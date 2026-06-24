import { useState } from 'react';
import { LineChart, PencilRuler, Radar } from 'lucide-react';
import { cn } from '../lib';
import { AnalyticsTab } from '../admin/Analytics';
import { EditorTab } from '../admin/Editor';
import { MarketInsightsTab } from '../admin/MarketInsights';

const TABS = [
  { id: 'analytics', label: 'Link Tracking & Analytics', icon: LineChart },
  { id: 'editor', label: 'Page & Profile Editor', icon: PencilRuler },
  { id: 'market', label: 'Market Insights & Outreach', icon: Radar },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function AdminView() {
  const [tab, setTab] = useState<TabId>('analytics');

  return (
    <div>
      <div className="mb-6 flex gap-1 overflow-x-auto rounded-2xl border border-[var(--ck-border)] bg-[var(--ck-surface)] p-1.5 ck-thin">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                tab === t.id
                  ? 'bg-[var(--ck-primary)] text-[var(--ck-primary-fg)] shadow-sm'
                  : 'text-[var(--ck-text-muted)] hover:bg-[var(--ck-surface-2)]'
              )}
            >
              <Icon size={16} />
              <span className="whitespace-nowrap">{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === 'analytics' && <AnalyticsTab />}
      {tab === 'editor' && <EditorTab />}
      {tab === 'market' && <MarketInsightsTab />}
    </div>
  );
}
