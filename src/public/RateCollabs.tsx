import { useState } from 'react';
import { ChevronDown, Clock, Quote, TrendingUp } from 'lucide-react';
import { useStore } from '../store';
import { Card, Badge, Button, SectionHeading } from '../ui';
import { money, cn } from '../lib';
import { PlatformChip, PLATFORM_META } from '../platforms';

export function RateCollabsSection() {
  const { profile } = useStore();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setOpen((prev) => ({ ...prev, [id]: !prev[id] }));

  const brands = profile.campaigns.map((c) => c.brand);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Work With Me"
        title="Rate Card & Collabs"
        sub="Transparent pricing and a track record of brand partnerships that deliver."
      />

      {/* Service / Rate cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {profile.rateCard.map((item) => {
          const isOpen = !!open[item.id];
          return (
            <Card key={item.id} className="p-5">
              <div className="flex items-start gap-3">
                <PlatformChip platform={item.platform} />
                <div className="min-w-0">
                  <div className="font-semibold text-[var(--ck-text)]">{item.service}</div>
                  <div className="text-sm text-[var(--ck-text-muted)]">
                    {PLATFORM_META[item.platform].label}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-2xl font-bold text-[var(--ck-text)]">
                  {money(item.price)}
                </div>
                <div className="text-xs text-[var(--ck-text-muted)]">starting at, per deliverable</div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-[var(--ck-text-muted)]">
                <Clock size={16} className="text-[var(--ck-accent)] shrink-0" />
                <span>{item.deliveryTime}</span>
              </div>

              <div className="mt-4">
                <Button
                  variant="ghost"
                  className="px-2 py-1 text-xs"
                  onClick={() => toggle(item.id)}
                >
                  {isOpen ? 'Hide Details' : 'Show Details'}
                  <ChevronDown
                    size={14}
                    className={cn('transition-transform', isOpen && 'rotate-180')}
                  />
                </Button>
                {isOpen && (
                  <div className="mt-3 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] p-3 text-sm text-[var(--ck-text)]">
                    {item.deliverables}
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Trusted By marquee */}
      <div>
        <p className="mb-3 text-sm text-[var(--ck-text-muted)]">Trusted by leading brands</p>
        <div className="ck-marquee overflow-hidden">
          <div className="ck-marquee-track gap-8">
            {brands.map((brand, i) => (
              <span
                key={`a-${i}`}
                className="text-lg font-bold text-[var(--ck-text-muted)] whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
            {brands.map((brand, i) => (
              <span
                key={`b-${i}`}
                className="text-lg font-bold text-[var(--ck-text-muted)] whitespace-nowrap"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Previous campaigns */}
      <div>
        <h3 className="mb-4 text-lg font-bold text-[var(--ck-text)]">Previous Campaigns</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.campaigns.map((c) => (
            <Card key={c.id} className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="font-bold text-[var(--ck-text)]">{c.brand}</div>
                <Badge tone="accent">{c.theme}</Badge>
              </div>

              <div className="mt-4 flex gap-3 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] p-3">
                <Quote size={18} className="shrink-0 text-[var(--ck-accent)]" />
                <p className="italic text-[var(--ck-text)]">{c.testimonial}</p>
              </div>

              <p className="mt-3 text-sm text-[var(--ck-text-muted)]">{c.brief}</p>

              <div className="mt-4 flex items-center gap-6 border-t border-[var(--ck-border)] pt-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-[var(--ck-accent)] shrink-0" />
                  <div>
                    <div className="text-xs text-[var(--ck-text-muted)]">Reach</div>
                    <div className="text-sm font-semibold text-[var(--ck-text)]">{c.reach}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-[var(--ck-accent)] shrink-0" />
                  <div>
                    <div className="text-xs text-[var(--ck-text-muted)]">Engagement</div>
                    <div className="text-sm font-semibold text-[var(--ck-text)]">{c.engagement}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
