import { useState, useMemo } from 'react';
import { useStore } from '../store';
import { Card, Badge, Button, Field, Select, SectionHeading } from '../ui';
import { money, compact, FOLLOWER_BRACKETS, PLATFORM_OPTIONS, cn } from '../lib';
import { PlatformChip, PLATFORM_META } from '../platforms';
import {
  Calculator,
  TrendingUp,
  Flame,
  Radar,
  Sparkles,
  Copy,
  Check,
  Building2,
} from 'lucide-react';
import type { PlatformId, SponsorOpportunity, BenchmarkBracket } from '../types';

// --- Demand level → Badge tone mapping --------------------------------------
const DEMAND_TONE: Record<
  BenchmarkBracket['demand'],
  'default' | 'warn' | 'accent' | 'success'
> = {
  Low: 'default',
  Moderate: 'warn',
  High: 'accent',
  'Very High': 'success',
};

export function MarketInsightsTab() {
  const { profile } = useStore();

  // --- Benchmarker state ----------------------------------------------------
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('youtube');
  const [selectedBracket, setSelectedBracket] = useState('50k-250k');

  const benchmark = useMemo(
    () =>
      profile.benchmarks.find(
        (b) => b.platform === selectedPlatform && b.bracket === selectedBracket
      ),
    [profile.benchmarks, selectedPlatform, selectedBracket]
  );

  // --- Pitch email state ----------------------------------------------------
  const [selectedSponsorId, setSelectedSponsorId] = useState(
    profile.sponsors[0]?.id ?? ''
  );
  const [generated, setGenerated] = useState('');
  const [copied, setCopied] = useState(false);

  const buildPitch = (sponsor: SponsorOpportunity): string => {
    const { name, title } = profile.bio;
    const top = [...profile.socials].sort((a, b) => b.followers - a.followers)[0];
    const topLine = top
      ? `${compact(top.followers)} followers on ${PLATFORM_META[top.platform].label} at a ${top.engagement}% engagement rate`
      : 'a highly engaged, growing audience';
    const link = `https://creatorkit.link/${profile.slug}`;

    return [
      `Subject: ${name} x ${sponsor.brand} — a partnership built for ${sponsor.seeking.toLowerCase()}`,
      ``,
      `Hi ${sponsor.brand} team,`,
      ``,
      `I'm ${name}, a ${title}. I've been following ${sponsor.brand} and noticed you're looking for ${sponsor.seeking.toLowerCase()} — that's exactly the kind of work I love to do, and I think there's a strong fit between my audience and your brand.`,
      ``,
      `My community is one of my proudest assets: ${topLine}. They trust my recommendations, and the brands I've partnered with consistently see real engagement rather than just impressions.`,
      ``,
      `I'd love to put together a tailored proposal for ${sponsor.brand}. You can explore my full media kit, audience demographics, and rate card here: ${link}`,
      ``,
      `Would you be open to a quick 15-minute call next week to talk through ideas? I'm confident we can build something that delivers real value for your team.`,
      ``,
      `Warm regards,`,
      `${name}`,
    ].join('\n');
  };

  const handleGenerate = () => {
    const sponsor = profile.sponsors.find((s) => s.id === selectedSponsorId);
    if (sponsor) {
      setGenerated(buildPitch(sponsor));
      setCopied(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const selectFromSponsor = (id: string) => {
    setSelectedSponsorId(id);
    document
      .getElementById('pitch-email-tool')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Market Insights & Outreach"
        sub="Benchmark your rates against the market, scout live sponsor campaigns, and generate tailored pitch emails in seconds."
      />

      {/* 2. Geography Rate Card Benchmarker ---------------------------------- */}
      <Card className="p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
            <Calculator size={18} />
          </span>
          <div>
            <h3 className="font-semibold text-[var(--ck-text)]">
              Rate Card Benchmarker
            </h3>
            <p className="text-xs text-[var(--ck-text-muted)]">
              See how your pricing stacks up across platforms and follower tiers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Platform">
            <Select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value as PlatformId)}
              options={PLATFORM_OPTIONS}
            />
          </Field>
          <Field label="Follower bracket">
            <Select
              value={selectedBracket}
              onChange={(e) => setSelectedBracket(e.target.value)}
              options={FOLLOWER_BRACKETS}
            />
          </Field>
        </div>

        {benchmark ? (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] p-5">
              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[var(--ck-text-muted)]">
                  Industry average
                </span>
                <span className="mt-1 block text-3xl font-bold text-[var(--ck-text)]">
                  {money(benchmark.avg)}
                </span>
                <span className="mt-1 block text-sm text-[var(--ck-text-muted)]">
                  Range {money(benchmark.min)} – {money(benchmark.max)}
                </span>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--ck-text-muted)]">
                  Demand level
                </span>
                <Badge tone={DEMAND_TONE[benchmark.demand]}>
                  {benchmark.demand === 'Very High' && <Flame size={12} />}
                  {benchmark.demand}
                </Badge>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-[var(--ck-primary-soft)] p-4">
              <Sparkles
                size={18}
                className="mt-0.5 shrink-0 text-[var(--ck-accent)]"
              />
              <p className="text-sm text-[var(--ck-text)]">{benchmark.insight}</p>
            </div>
          </div>
        ) : (
          <p className="mt-5 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] p-4 text-sm text-[var(--ck-text-muted)]">
            No benchmark data for this combination yet — try another platform or
            bracket.
          </p>
        )}
      </Card>

      {/* 3. Active Sponsor Campaigns ---------------------------------------- */}
      <Card className="p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
            <Radar size={18} />
          </span>
          <div>
            <h3 className="font-semibold text-[var(--ck-text)]">
              Active Sponsor Campaigns
            </h3>
            <p className="text-xs text-[var(--ck-text-muted)]">
              Brands actively seeking creators right now.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {profile.sponsors.map((s) => (
            <div
              key={s.id}
              className="flex flex-col gap-3 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface)] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Building2 size={18} className="text-[var(--ck-text-muted)]" />
                  <span className="font-bold text-[var(--ck-text)]">
                    {s.brand}
                  </span>
                </div>
                <Badge tone="accent">{s.category}</Badge>
              </div>

              <span className="text-sm font-semibold text-[var(--ck-text)]">
                {s.budgetTier}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {s.platforms.map((p) => (
                  <PlatformChip key={p} platform={p} size={26} />
                ))}
              </div>

              <p className="text-sm text-[var(--ck-text-muted)]">{s.seeking}</p>

              <div className="mt-auto pt-1">
                <Button variant="outline" onClick={() => selectFromSponsor(s.id)}>
                  <Sparkles size={15} />
                  Generate Pitch
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 4. Auto-Generated Sponsor Pitch Email ------------------------------ */}
      <Card id="pitch-email-tool" className="p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
            <Sparkles size={18} />
          </span>
          <div>
            <h3 className="font-semibold text-[var(--ck-text)]">
              Sponsor Pitch Email Generator
            </h3>
            <p className="text-xs text-[var(--ck-text-muted)]">
              Craft a warm, tailored outreach email for any active sponsor.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Field label="Sponsor">
              <Select
                value={selectedSponsorId}
                onChange={(e) => setSelectedSponsorId(e.target.value)}
                options={profile.sponsors.map((s) => ({
                  value: s.id,
                  label: s.brand,
                }))}
              />
            </Field>
          </div>
          <Button onClick={handleGenerate} disabled={!selectedSponsorId}>
            <Sparkles size={16} />
            Generate Custom Pitch
          </Button>
        </div>

        {generated && (
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--ck-text-muted)]">
                Generated email
              </span>
              <Button variant="outline" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check size={15} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={15} />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <pre
              className={cn(
                'ck-thin max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-[var(--ck-surface-2)] p-4',
                'font-mono text-sm leading-relaxed text-[var(--ck-text)]'
              )}
            >
              {generated}
            </pre>
          </div>
        )}
      </Card>
    </div>
  );
}
