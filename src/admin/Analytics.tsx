import type { ReactNode } from 'react';
import {
  Eye,
  Users,
  Clock,
  Inbox,
  Monitor,
  Smartphone,
  Tablet,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { useStore } from '../store';
import { Card, Badge, Button, SectionHeading, Bar } from '../ui';
import { compact, duration, relativeTime, cn } from '../lib';

function StatCard({
  icon,
  label,
  value,
  trend,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  trend?: number;
}) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
          {icon}
        </span>
        {trend !== undefined && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
            <ArrowUpRight size={12} />+{trend}%
          </span>
        )}
      </div>
      <div className="mt-3 text-2xl font-bold text-[var(--ck-text)]">{value}</div>
      <div className="text-xs text-[var(--ck-text-muted)]">{label}</div>
    </Card>
  );
}

const DEVICE_ICON = {
  Desktop: Monitor,
  Mobile: Smartphone,
  Tablet: Tablet,
} as const;

export function AnalyticsTab() {
  const { profile, setProposalStatus } = useStore();
  const { analytics, proposals } = profile;

  const activeProposals = proposals.filter((p) => p.status !== 'replied').length;

  const referrers = [...analytics.referrers].sort((a, b) => b.clicks - a.clicks);
  const maxClicks = referrers.reduce((m, r) => Math.max(m, r.clicks), 0);

  const totalDevices =
    analytics.devices.desktop + analytics.devices.mobile + analytics.devices.tablet;
  const pct = (n: number) => (totalDevices > 0 ? Math.round((n / totalDevices) * 100) : 0);
  const deviceRows = [
    { key: 'Desktop' as const, label: 'Desktop', value: pct(analytics.devices.desktop) },
    { key: 'Mobile' as const, label: 'Mobile', value: pct(analytics.devices.mobile) },
    { key: 'Tablet' as const, label: 'Tablet', value: pct(analytics.devices.tablet) },
  ];

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Link Tracking & Analytics"
        sub="See how visitors engage with your link-in-bio and manage incoming brand deals."
      />

      {/* Summary metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={<Eye size={18} />}
          label="Total Link Views"
          value={compact(analytics.totalViews)}
          trend={analytics.viewsTrend}
        />
        <StatCard
          icon={<Users size={18} />}
          label="Unique Visitors"
          value={compact(analytics.uniqueVisitors)}
        />
        <StatCard
          icon={<Clock size={18} />}
          label="Avg Session Time"
          value={duration(analytics.avgSessionSeconds)}
        />
        <StatCard
          icon={<Inbox size={18} />}
          label="Active Proposals"
          value={`${activeProposals}`}
        />
      </div>

      {/* Referrers + Devices */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-4 font-semibold text-[var(--ck-text)]">
            Traffic Referrer Channels
          </h3>
          <div className="space-y-3">
            {referrers.map((r) => (
              <div key={r.source}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="text-[var(--ck-text)]">{r.source}</span>
                  <span className="font-semibold text-[var(--ck-text-muted)]">
                    {compact(r.clicks)}
                  </span>
                </div>
                <Bar value={r.clicks} max={maxClicks} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 font-semibold text-[var(--ck-text)]">Device Breakdown</h3>
          <div className="space-y-3">
            {deviceRows.map((d) => {
              const Icon = DEVICE_ICON[d.key];
              return (
                <div key={d.key}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-[var(--ck-text)]">
                      <Icon size={16} className="text-[var(--ck-text-muted)]" />
                      {d.label}
                    </span>
                    <span className="font-semibold text-[var(--ck-text-muted)]">
                      {d.value}%
                    </span>
                  </div>
                  <Bar value={d.value} max={100} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Live activity */}
      <Card className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-[var(--ck-text)]">Live Link Activity Tracker</h3>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ck-text-muted)]">
            <span className="ck-live-dot h-2 w-2 rounded-full bg-emerald-500" />
            Live
          </span>
        </div>
        <div className="ck-thin max-h-80 space-y-1 overflow-auto">
          {analytics.activity.map((a) => {
            const Icon = DEVICE_ICON[a.device];
            return (
              <div
                key={a.id}
                className="flex items-start gap-3 rounded-xl px-2 py-2 hover:bg-[var(--ck-surface-2)]"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ck-surface-2)] text-[var(--ck-text-muted)]">
                  <Icon size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-sm text-[var(--ck-text)]">{a.action}</div>
                  <div className="flex items-center gap-1 text-xs text-[var(--ck-text-muted)]">
                    <MapPin size={12} className="shrink-0" />
                    <span className="truncate">
                      {a.location} · via {a.referrer}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-xs text-[var(--ck-text-muted)]">
                  {relativeTime(a.timestamp)}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Proposals inbox */}
      <Card className="p-5">
        <h3 className="mb-4 font-semibold text-[var(--ck-text)]">
          Incoming Brand Partnerships Inbox
        </h3>
        <div className="space-y-3">
          {proposals.map((p) => {
            const statusBadge =
              p.status === 'unread' ? (
                <Badge tone="warn">Unread</Badge>
              ) : p.status === 'replied' ? (
                <Badge tone="success">Replied</Badge>
              ) : (
                <Badge tone="default">Read</Badge>
              );
            return (
              <div
                key={p.id}
                className={cn(
                  'rounded-xl border border-[var(--ck-border)] p-4',
                  p.status === 'unread' &&
                    'border-l-4 border-l-[var(--ck-primary)] bg-[var(--ck-primary-soft)]'
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-[var(--ck-text)]">
                      {p.senderName} · {p.senderCompany}
                    </div>
                    <div className="text-sm text-[var(--ck-text-muted)]">{p.senderEmail}</div>
                  </div>
                  <span className="shrink-0 text-xs text-[var(--ck-text-muted)]">
                    {relativeTime(p.timestamp)}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {statusBadge}
                  <Badge tone="accent">{p.campaignType}</Badge>
                  <span className="text-sm font-semibold text-[var(--ck-accent)]">
                    {p.budget}
                  </span>
                </div>

                <p className="mt-2 text-sm text-[var(--ck-text-muted)]">{p.message}</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {p.status === 'unread' && (
                    <Button
                      variant="outline"
                      className="px-3 py-1.5 text-xs"
                      onClick={() => setProposalStatus(p.id, 'read')}
                    >
                      Mark as Read
                    </Button>
                  )}
                  {p.status !== 'replied' && (
                    <Button
                      variant="outline"
                      className="px-3 py-1.5 text-xs"
                      onClick={() => setProposalStatus(p.id, 'replied')}
                    >
                      Mark as Replied
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="px-3 py-1.5 text-xs"
                    onClick={() => {
                      window.location.href = 'mailto:' + p.senderEmail;
                    }}
                  >
                    Reply via Email
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
