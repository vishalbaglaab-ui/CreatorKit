import { Globe, Users, Calendar } from 'lucide-react';
import { useStore } from '../store';
import { Card, Badge, SectionHeading, Bar } from '../ui';
import { compact, cn } from '../lib';
import { PlatformChip, PLATFORM_META } from '../platforms';

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[var(--ck-surface-2)] px-3 py-2.5">
      <div className="text-base font-bold text-[var(--ck-text)]">{value}</div>
      <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-[var(--ck-text-muted)]">
        {label}
      </div>
    </div>
  );
}

function SubCardHeading({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
        {icon}
      </span>
      <h4 className="text-sm font-semibold text-[var(--ck-text)]">{title}</h4>
    </div>
  );
}

export function BioAudienceSection() {
  const { profile } = useStore();
  const { socials, demographics } = profile;

  const maxGeo = Math.max(1, ...demographics.geography.map((g) => g.percentage));
  const maxAge = Math.max(1, ...demographics.age.map((a) => a.percentage));
  const maxGender = Math.max(
    1,
    demographics.gender.male,
    demographics.gender.female,
    demographics.gender.nonBinary
  );

  const genderRows: { label: string; value: number }[] = [
    { label: 'Male', value: demographics.gender.male },
    { label: 'Female', value: demographics.gender.female },
    { label: 'Non-binary', value: demographics.gender.nonBinary },
  ];

  return (
    <div className="space-y-6">
      <SectionHeading
        eyebrow="Reach"
        title="Bio & Audience Stats"
        sub="Platform-by-platform performance and a breakdown of who's watching."
      />

      {/* Per-platform stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {socials.map((s) => (
          <Card key={s.platform} className="p-4">
            <div className="flex items-center gap-3">
              <PlatformChip platform={s.platform} />
              <div className="min-w-0">
                <div className="truncate font-mono text-sm font-semibold text-[var(--ck-text)]">
                  {s.handle}
                </div>
                <div className="text-xs text-[var(--ck-text-muted)]">
                  {PLATFORM_META[s.platform].label}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <Stat label="Followers" value={compact(s.followers)} />
              <Stat label="Engagement" value={`${s.engagement}%`} />
              <Stat label="Monthly Views" value={compact(s.monthlyViews)} />
            </div>

            <p className="mt-3 text-xs text-[var(--ck-text-muted)]">{s.focus}</p>
          </Card>
        ))}
      </div>

      {/* Demographics */}
      <div>
        <h3 className="mb-4 text-lg font-bold text-[var(--ck-text)]">Audience Demographics</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Geography */}
          <Card className="p-4">
            <SubCardHeading icon={<Globe size={15} />} title="Geography" />
            <div className="space-y-3">
              {demographics.geography.map((g) => (
                <div key={g.country}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-[var(--ck-text)]">{g.country}</span>
                    <span className="font-medium text-[var(--ck-text-muted)]">{g.percentage}%</span>
                  </div>
                  <Bar value={g.percentage} max={maxGeo} />
                </div>
              ))}
            </div>
          </Card>

          {/* Age */}
          <Card className="p-4">
            <SubCardHeading icon={<Calendar size={15} />} title="Age Distribution" />
            <div className="space-y-3">
              {demographics.age.map((a) => (
                <div key={a.bracket}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span
                      className={cn(
                        'flex items-center gap-2',
                        a.primary
                          ? 'font-semibold text-[var(--ck-text)]'
                          : 'text-[var(--ck-text)]'
                      )}
                    >
                      {a.bracket}
                      {a.primary && <Badge tone="accent">Primary</Badge>}
                    </span>
                    <span className="font-medium text-[var(--ck-text-muted)]">{a.percentage}%</span>
                  </div>
                  <Bar
                    value={a.percentage}
                    max={maxAge}
                    color={a.primary ? 'var(--ck-accent)' : undefined}
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Gender */}
          <Card className="p-4">
            <SubCardHeading icon={<Users size={15} />} title="Gender" />
            <div className="space-y-3">
              {genderRows.map((g) => (
                <div key={g.label}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-[var(--ck-text)]">{g.label}</span>
                    <span className="font-medium text-[var(--ck-text-muted)]">{g.value}%</span>
                  </div>
                  <Bar value={g.value} max={maxGender} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
