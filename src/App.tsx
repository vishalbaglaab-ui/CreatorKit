import { useEffect, useState } from 'react';
import {
  Copy,
  Check,
  LayoutDashboard,
  Eye,
  RotateCcw,
  LogOut,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { useStore } from './store';
import { cn } from './lib';
import { Button } from './ui';
import { AdminView } from './views/AdminView';
import { PublicView } from './views/PublicView';

type View = 'admin' | 'public';

export function App() {
  const { profile, reset } = useStore();
  const [view, setView] = useState<View>('admin');
  const [copied, setCopied] = useState(false);

  // Apply dynamic theme (palette + typography) to the document for the public view,
  // while the admin chrome stays neutral via its own scope.
  const publicUrl = `creatorkit.link/${profile.slug}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`https://${publicUrl}`);
    } catch {
      /* clipboard may be blocked */
    }
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const onReset = () => {
    if (confirm('Reset all profile content back to the CreatorKit defaults? This cannot be undone.')) {
      reset();
    }
  };

  return (
    // Admin chrome uses the slate palette regardless of the creator's public theme.
    <div
      data-palette="slate"
      data-font="inter"
      className="ck-scope min-h-screen bg-[var(--ck-bg)]"
    >
      <Header
        view={view}
        setView={setView}
        publicUrl={publicUrl}
        copied={copied}
        copyLink={copyLink}
        onReset={onReset}
        ownerName={profile.bio.name}
        avatar={profile.bio.avatarUrl}
      />

      {copied && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-xl bg-[var(--ck-text)] px-4 py-2 text-sm font-medium text-white shadow-lg">
          Link copied to clipboard
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        {view === 'admin' ? <AdminView /> : <PublicView />}
      </main>
    </div>
  );
}

function Header({
  view,
  setView,
  publicUrl,
  copied,
  copyLink,
  onReset,
  ownerName,
  avatar,
}: {
  view: View;
  setView: (v: View) => void;
  publicUrl: string;
  copied: boolean;
  copyLink: () => void;
  onReset: () => void;
  ownerName: string;
  avatar: string;
}) {
  const [menu, setMenu] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--ck-border)] bg-[var(--ck-surface)]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        {/* Wordmark */}
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ck-accent)] text-white">
            <Sparkles size={18} />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[var(--ck-text)]">
            CreatorKit<span className="text-[var(--ck-accent)]">.Link</span>
          </span>
          <span className="rounded-md bg-[var(--ck-surface-2)] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--ck-text-muted)]">
            Beta v1.4
          </span>
        </div>

        {/* View toggle */}
        <div className="order-3 flex w-full items-center rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] p-1 sm:order-none sm:ml-2 sm:w-auto">
          <ToggleBtn active={view === 'admin'} onClick={() => setView('admin')} icon={<LayoutDashboard size={16} />}>
            Creator Workspace
          </ToggleBtn>
          <ToggleBtn active={view === 'public'} onClick={() => setView('public')} icon={<Eye size={16} />}>
            Live Share Link
          </ToggleBtn>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          {/* Vanity link + copy */}
          <button
            onClick={copyLink}
            className="hidden items-center gap-2 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface)] px-3 py-2 text-sm text-[var(--ck-text-muted)] hover:bg-[var(--ck-surface-2)] md:flex"
            title="Copy public link"
          >
            <span className="font-mono text-[var(--ck-text)]">{publicUrl}</span>
            {copied ? <Check size={15} className="text-emerald-500" /> : <Copy size={15} />}
          </button>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setMenu((m) => !m)}
              className="flex items-center gap-2 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface)] py-1.5 pl-1.5 pr-2.5 hover:bg-[var(--ck-surface-2)]"
            >
              <img src={avatar} alt="" className="h-7 w-7 rounded-lg object-cover" />
              <span className="hidden text-left sm:block">
                <span className="block text-xs font-semibold leading-tight text-[var(--ck-text)]">
                  {ownerName}
                </span>
                <span className="block text-[10px] leading-tight text-[var(--ck-text-muted)]">
                  Workspace Owner
                </span>
              </span>
              <ChevronDown size={15} className="text-[var(--ck-text-muted)]" />
            </button>
            {menu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenu(false)} />
                <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface)] shadow-lg">
                  <button
                    onClick={() => {
                      setMenu(false);
                      copyLink();
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[var(--ck-text)] hover:bg-[var(--ck-surface-2)] md:hidden"
                  >
                    <Copy size={15} /> Copy public link
                  </button>
                  <button
                    onClick={() => {
                      setMenu(false);
                      onReset();
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-[var(--ck-text)] hover:bg-[var(--ck-surface-2)]"
                  >
                    <RotateCcw size={15} /> Reset defaults
                  </button>
                  <button
                    onClick={() => {
                      setMenu(false);
                      alert('You would be signed out of the workspace. (Demo)');
                    }}
                    className="flex w-full items-center gap-2 border-t border-[var(--ck-border)] px-4 py-2.5 text-sm text-rose-500 hover:bg-rose-50"
                  >
                    <LogOut size={15} /> Sign Out of Workspace
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function ToggleBtn({
  active,
  onClick,
  icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all sm:flex-none',
        active
          ? 'bg-[var(--ck-surface)] text-[var(--ck-text)] shadow-sm'
          : 'text-[var(--ck-text-muted)] hover:text-[var(--ck-text)]'
      )}
    >
      {icon}
      {children}
    </button>
  );
}
