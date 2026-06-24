import { useState } from 'react';
import {
  BadgeCheck,
  MapPin,
  Share2,
  Send,
  Sparkles,
  BarChart3,
  Receipt,
  Film,
} from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib';
import { Badge, Button } from '../ui';
import { BioAudienceSection } from '../public/BioAudience';
import { RateCollabsSection } from '../public/RateCollabs';
import { FeaturedMediaSection } from '../public/FeaturedMedia';
import { PitchSection } from '../public/PitchForm';

const SECTIONS = [
  { id: 'bio', label: 'Bio & Audience Stats', icon: BarChart3 },
  { id: 'rates', label: 'Rate Card & Collabs', icon: Receipt },
  { id: 'featured', label: 'Featured & Media Kit', icon: Film },
  { id: 'pitch', label: 'Send Sponsorship Pitch', icon: Send },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

export function PublicView() {
  const { profile } = useStore();
  const { appearance } = profile;
  const [active, setActive] = useState<SectionId>('bio');

  const tabbed = appearance.layout === 'classic';

  const scrollTo = (id: SectionId) => {
    setActive(id);
    if (!tabbed) {
      document.getElementById(`pub-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      data-palette={appearance.palette}
      data-font={appearance.font}
      className="ck-scope -mx-4 -my-6 min-h-screen bg-[var(--ck-bg)] px-4 py-6 sm:-mx-6 sm:px-6"
    >
      <div
        className={cn(
          'mx-auto w-full',
          appearance.layout === 'asymmetric' ? 'max-w-6xl lg:flex lg:gap-8' : 'max-w-4xl'
        )}
      >
        {/* Hero / profile */}
        <Hero asymmetric={appearance.layout === 'asymmetric'} />

        <div className="min-w-0 flex-1">
          {/* Section navigation */}
          <nav className="sticky top-[64px] z-20 -mx-1 mb-6 flex gap-1 overflow-x-auto rounded-2xl border border-[var(--ck-border)] bg-[var(--ck-surface)]/95 p-1.5 backdrop-blur ck-thin">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all',
                    active === s.id
                      ? 'bg-[var(--ck-primary)] text-[var(--ck-primary-fg)] shadow-sm'
                      : 'text-[var(--ck-text-muted)] hover:bg-[var(--ck-surface-2)]'
                  )}
                >
                  <Icon size={16} />
                  <span className="whitespace-nowrap">{s.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Content */}
          {tabbed ? (
            <div>
              {active === 'bio' && <BioAudienceSection />}
              {active === 'rates' && <RateCollabsSection />}
              {active === 'featured' && <FeaturedMediaSection />}
              {active === 'pitch' && <PitchSection />}
            </div>
          ) : (
            <div className="space-y-12">
              <div id="pub-bio">
                <BioAudienceSection />
              </div>
              <div id="pub-rates">
                <RateCollabsSection />
              </div>
              <div id="pub-featured">
                <FeaturedMediaSection />
              </div>
              <div id="pub-pitch">
                <PitchSection />
              </div>
            </div>
          )}

          <Footer />
        </div>
      </div>
    </div>
  );
}

function Hero({ asymmetric }: { asymmetric: boolean }) {
  const { profile } = useStore();
  const { bio } = profile;
  const publicUrl = `https://creatorkit.link/${profile.slug}`;

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: bio.name, url: publicUrl });
      } else {
        await navigator.clipboard.writeText(publicUrl);
        alert('Link copied to clipboard');
      }
    } catch {
      /* user dismissed share sheet */
    }
  };

  return (
    <div
      className={cn(
        'mb-6 overflow-hidden rounded-3xl border border-[var(--ck-border)] bg-[var(--ck-surface)]',
        asymmetric && 'lg:sticky lg:top-[64px] lg:mb-0 lg:w-80 lg:self-start'
      )}
    >
      <div className="h-24 bg-gradient-to-r from-[var(--ck-primary)] to-[var(--ck-accent)]" />
      <div className="px-6 pb-6">
        <img
          src={bio.avatarUrl}
          alt={bio.name}
          className="-mt-12 h-24 w-24 rounded-2xl border-4 border-[var(--ck-surface)] object-cover shadow-md"
        />
        <div className="mt-3 flex items-center gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ck-text)]">{bio.name}</h1>
          {bio.verified && (
            <span className="inline-flex items-center gap-1 text-[var(--ck-accent)]" title="Verified Creator">
              <BadgeCheck size={20} />
            </span>
          )}
        </div>
        <p className="font-medium text-[var(--ck-text)]">{bio.title}</p>
        <p className="mt-1 flex items-center gap-1 text-sm text-[var(--ck-text-muted)]">
          <MapPin size={14} /> {bio.location}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {bio.expertise.map((tag) => (
            <Badge key={tag} tone="accent">
              {tag}
            </Badge>
          ))}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--ck-text-muted)]">{bio.pitch}</p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button
            className="flex-1"
            onClick={() => document.getElementById('pub-pitch')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Send size={16} /> Pitch Partnership
          </Button>
          <Button variant="outline" onClick={share}>
            <Share2 size={16} /> Share Link
          </Button>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16 rounded-3xl border border-[var(--ck-border)] bg-[var(--ck-surface)] p-8 text-center">
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ck-text-muted)]">
        <Sparkles size={15} className="text-[var(--ck-accent)]" /> Powered by CreatorKit.Link
      </span>
      <p className="mt-2 text-sm text-[var(--ck-text-muted)]">
        One link. Your living media kit. Always up to date.
      </p>
      <Button
        variant="subtle"
        className="mt-4"
        onClick={() => alert('Sign up flow — start your own CreatorKit.Link! (Demo)')}
      >
        Claim your own CreatorKit.Link →
      </Button>
    </footer>
  );
}
