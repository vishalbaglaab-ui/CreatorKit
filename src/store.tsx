import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  CreatorProfile,
  Proposal,
  ProposalStatus,
  RateCardItem,
  Campaign,
} from './types';
import { SEED_PROFILE } from './seed';

const STORAGE_KEY = 'creatorkit.profile.v1';

function loadProfile(): CreatorProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...structuredClone(SEED_PROFILE), ...JSON.parse(raw) };
  } catch {
    /* ignore corrupt storage */
  }
  return structuredClone(SEED_PROFILE);
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

type PatchFn = (p: CreatorProfile) => CreatorProfile;

interface StoreValue {
  profile: CreatorProfile;
  update: (patch: Partial<CreatorProfile> | PatchFn) => void;
  reset: () => void;
  // convenience mutators
  addRateCard: (item: Omit<RateCardItem, 'id'>) => void;
  removeRateCard: (id: string) => void;
  addCampaign: (item: Omit<Campaign, 'id'>) => void;
  removeCampaign: (id: string) => void;
  addProposal: (item: Omit<Proposal, 'id' | 'timestamp' | 'status'>) => void;
  setProposalStatus: (id: string, status: ProposalStatus) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<CreatorProfile>(loadProfile);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      /* storage may be full / unavailable */
    }
  }, [profile]);

  const update = useCallback((patch: Partial<CreatorProfile> | PatchFn) => {
    setProfile((prev) =>
      typeof patch === 'function' ? patch(prev) : { ...prev, ...patch }
    );
  }, []);

  const reset = useCallback(() => {
    const fresh = structuredClone(SEED_PROFILE);
    setProfile(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      profile,
      update,
      reset,
      addRateCard: (item) =>
        update((p) => ({ ...p, rateCard: [...p.rateCard, { ...item, id: uid('rc') }] })),
      removeRateCard: (id) =>
        update((p) => ({ ...p, rateCard: p.rateCard.filter((r) => r.id !== id) })),
      addCampaign: (item) =>
        update((p) => ({ ...p, campaigns: [...p.campaigns, { ...item, id: uid('cmp') }] })),
      removeCampaign: (id) =>
        update((p) => ({ ...p, campaigns: p.campaigns.filter((c) => c.id !== id) })),
      addProposal: (item) =>
        update((p) => ({
          ...p,
          proposals: [
            {
              ...item,
              id: uid('pr'),
              timestamp: new Date().toISOString(),
              status: 'unread' as ProposalStatus,
            },
            ...p.proposals,
          ],
          analytics: { ...p.analytics, totalViews: p.analytics.totalViews },
        })),
      setProposalStatus: (id, status) =>
        update((p) => ({
          ...p,
          proposals: p.proposals.map((pr) => (pr.id === id ? { ...pr, status } : pr)),
        })),
    }),
    [profile, update, reset]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
