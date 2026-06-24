import { useState } from 'react';
import { User, BarChart3, Receipt, Award, Mail, Palette, Trash2, Plus } from 'lucide-react';
import { useStore } from '../store';
import { Card, Button, Field, Input, Textarea, Select, Accordion } from '../ui';
import {
  PLATFORM_OPTIONS,
  LAYOUT_OPTIONS,
  PALETTE_OPTIONS,
  FONT_OPTIONS,
  money,
  cn,
} from '../lib';
import { PlatformChip, PLATFORM_META } from '../platforms';
import type { PlatformId } from '../types';

export function EditorTab() {
  const {
    profile,
    update,
    addRateCard,
    removeRateCard,
    addCampaign,
    removeCampaign,
  } = useStore();

  // --- local form state: new deliverable ------------------------------------
  const [rcService, setRcService] = useState('');
  const [rcPlatform, setRcPlatform] = useState<PlatformId>('youtube');
  const [rcPrice, setRcPrice] = useState(0);
  const [rcDeliverables, setRcDeliverables] = useState('');
  const [rcDeliveryTime, setRcDeliveryTime] = useState('');

  function submitRateCard() {
    if (!rcService.trim()) return;
    addRateCard({
      service: rcService.trim(),
      platform: rcPlatform,
      price: rcPrice,
      deliverables: rcDeliverables,
      deliveryTime: rcDeliveryTime,
    });
    setRcService('');
    setRcPlatform('youtube');
    setRcPrice(0);
    setRcDeliverables('');
    setRcDeliveryTime('');
  }

  // --- local form state: new campaign ---------------------------------------
  const [cpBrand, setCpBrand] = useState('');
  const [cpTheme, setCpTheme] = useState('');
  const [cpBrief, setCpBrief] = useState('');
  const [cpReach, setCpReach] = useState('');
  const [cpEngagement, setCpEngagement] = useState('');
  const [cpTestimonial, setCpTestimonial] = useState('');

  function submitCampaign() {
    if (!cpBrand.trim()) return;
    addCampaign({
      brand: cpBrand.trim(),
      theme: cpTheme,
      brief: cpBrief,
      reach: cpReach,
      engagement: cpEngagement,
      testimonial: cpTestimonial,
    });
    setCpBrand('');
    setCpTheme('');
    setCpBrief('');
    setCpReach('');
    setCpEngagement('');
    setCpTestimonial('');
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[var(--ck-text)]">Profile Builder</h1>
        <p className="mt-1 text-[var(--ck-text-muted)]">
          Edit your live profile. Every change publishes to your public page instantly.
        </p>
      </div>

      <div className="space-y-4">
        {/* ===== Section A — Bio & Global Branding ===== */}
        <Accordion
          title="Bio & Global Branding"
          subtitle="Your name, headline, avatar and elevator pitch"
          icon={<User size={18} />}
          defaultOpen
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Creator name" required>
              <Input
                value={profile.bio.name}
                onChange={(e) =>
                  update((p) => ({ ...p, bio: { ...p.bio, name: e.target.value } }))
                }
                placeholder="Jordan Rivers"
              />
            </Field>
            <Field label="Professional title">
              <Input
                value={profile.bio.title}
                onChange={(e) =>
                  update((p) => ({ ...p, bio: { ...p.bio, title: e.target.value } }))
                }
                placeholder="Tech Educator & Creator"
              />
            </Field>
            <Field label="Location">
              <Input
                value={profile.bio.location}
                onChange={(e) =>
                  update((p) => ({ ...p, bio: { ...p.bio, location: e.target.value } }))
                }
                placeholder="San Francisco, CA"
              />
            </Field>
            <Field label="Avatar image URL" hint="A square image looks best">
              <Input
                value={profile.bio.avatarUrl}
                onChange={(e) =>
                  update((p) => ({ ...p, bio: { ...p.bio, avatarUrl: e.target.value } }))
                }
                placeholder="https://…"
              />
            </Field>
          </div>

          <Field label="Pitch / bio description" hint="A short summary shown at the top of your page">
            <Textarea
              value={profile.bio.pitch}
              onChange={(e) =>
                update((p) => ({ ...p, bio: { ...p.bio, pitch: e.target.value } }))
              }
              placeholder="I help brands reach engaged audiences through…"
            />
          </Field>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] px-4 py-3">
            <input
              type="checkbox"
              checked={profile.bio.verified}
              onChange={(e) =>
                update((p) => ({ ...p, bio: { ...p.bio, verified: e.target.checked } }))
              }
              className="h-4 w-4 accent-[var(--ck-primary)]"
            />
            <span className="text-sm font-medium text-[var(--ck-text)]">
              Verified Creator
              <span className="ml-2 font-normal text-[var(--ck-text-muted)]">
                Show a verification badge on your public profile
              </span>
            </span>
          </label>
        </Accordion>

        {/* ===== Section B — Social Platform Metrics ===== */}
        <Accordion
          title="Social Platform Metrics"
          subtitle="Followers, engagement and reach per platform"
          icon={<BarChart3 size={18} />}
        >
          <div className="space-y-4">
            {profile.socials.map((s) => (
              <Card key={s.platform} className="p-4">
                <div className="mb-3 flex items-center gap-3">
                  <PlatformChip platform={s.platform} />
                  <span className="font-semibold text-[var(--ck-text)]">
                    {PLATFORM_META[s.platform].label}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Handle">
                    <Input
                      value={s.handle}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          socials: p.socials.map((x) =>
                            x.platform === s.platform ? { ...x, handle: e.target.value } : x
                          ),
                        }))
                      }
                      placeholder="@yourhandle"
                    />
                  </Field>
                  <Field label="Followers">
                    <Input
                      type="number"
                      value={s.followers}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          socials: p.socials.map((x) =>
                            x.platform === s.platform
                              ? { ...x, followers: Number(e.target.value) || 0 }
                              : x
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Engagement %">
                    <Input
                      type="number"
                      step="0.1"
                      value={s.engagement}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          socials: p.socials.map((x) =>
                            x.platform === s.platform
                              ? { ...x, engagement: Number(e.target.value) || 0 }
                              : x
                          ),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Monthly views">
                    <Input
                      type="number"
                      value={s.monthlyViews}
                      onChange={(e) =>
                        update((p) => ({
                          ...p,
                          socials: p.socials.map((x) =>
                            x.platform === s.platform
                              ? { ...x, monthlyViews: Number(e.target.value) || 0 }
                              : x
                          ),
                        }))
                      }
                    />
                  </Field>
                </div>
              </Card>
            ))}
          </div>
        </Accordion>

        {/* ===== Section C — Deliverables & Rate Card Items ===== */}
        <Accordion
          title="Deliverables & Rate Card Items"
          subtitle="The services brands can book and what they cost"
          icon={<Receipt size={18} />}
        >
          <div className="space-y-2">
            {profile.rateCard.length === 0 && (
              <p className="text-sm text-[var(--ck-text-muted)]">No deliverables yet.</p>
            )}
            {profile.rateCard.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] px-3 py-2.5"
              >
                <PlatformChip platform={item.platform} size={32} />
                <span className="flex-1 text-sm font-medium text-[var(--ck-text)]">
                  {item.service}
                </span>
                <span className="text-sm font-semibold text-[var(--ck-text)]">
                  {money(item.price)}
                </span>
                <Button
                  variant="ghost"
                  onClick={() => removeRateCard(item.id)}
                  title="Remove deliverable"
                  className="px-2"
                >
                  <Trash2 size={16} className="text-rose-500" />
                </Button>
              </div>
            ))}
          </div>

          <Card className="mt-2 p-4">
            <h3 className="mb-3 text-sm font-semibold text-[var(--ck-text)]">
              Create New Deliverable Service
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Service" required>
                <Input
                  value={rcService}
                  onChange={(e) => setRcService(e.target.value)}
                  placeholder="Dedicated video review"
                />
              </Field>
              <Field label="Platform">
                <Select
                  value={rcPlatform}
                  onChange={(e) => setRcPlatform(e.target.value as PlatformId)}
                  options={PLATFORM_OPTIONS}
                />
              </Field>
              <Field label="Price (USD)">
                <Input
                  type="number"
                  value={rcPrice}
                  onChange={(e) => setRcPrice(Number(e.target.value) || 0)}
                />
              </Field>
              <Field label="Delivery time">
                <Input
                  value={rcDeliveryTime}
                  onChange={(e) => setRcDeliveryTime(e.target.value)}
                  placeholder="2 weeks"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Deliverables">
                  <Textarea
                    value={rcDeliverables}
                    onChange={(e) => setRcDeliverables(e.target.value)}
                    placeholder="1 long-form video, 3 community posts, usage rights…"
                  />
                </Field>
              </div>
            </div>
            <div className="mt-3">
              <Button onClick={submitRateCard} disabled={!rcService.trim()}>
                <Plus size={16} /> Add Deliverable
              </Button>
            </div>
          </Card>
        </Accordion>

        {/* ===== Section D — Brand Campaigns & Testimonials ===== */}
        <Accordion
          title="Brand Campaigns & Testimonials"
          subtitle="Past collaborations that build trust"
          icon={<Award size={18} />}
        >
          <div className="space-y-2">
            {profile.campaigns.length === 0 && (
              <p className="text-sm text-[var(--ck-text-muted)]">No campaigns logged yet.</p>
            )}
            {profile.campaigns.map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface-2)] px-3 py-2.5"
              >
                <span className="flex-1">
                  <span className="block text-sm font-medium text-[var(--ck-text)]">{c.brand}</span>
                  <span className="block text-xs text-[var(--ck-text-muted)]">{c.theme}</span>
                </span>
                <Button
                  variant="ghost"
                  onClick={() => removeCampaign(c.id)}
                  title="Remove campaign"
                  className="px-2"
                >
                  <Trash2 size={16} className="text-rose-500" />
                </Button>
              </div>
            ))}
          </div>

          <Card className="mt-2 p-4">
            <h3 className="mb-3 text-sm font-semibold text-[var(--ck-text)]">Log Brand Campaign</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Brand" required>
                <Input
                  value={cpBrand}
                  onChange={(e) => setCpBrand(e.target.value)}
                  placeholder="Acme Corp"
                />
              </Field>
              <Field label="Theme">
                <Input
                  value={cpTheme}
                  onChange={(e) => setCpTheme(e.target.value)}
                  placeholder="Product launch"
                />
              </Field>
              <Field label="Reach">
                <Input
                  value={cpReach}
                  onChange={(e) => setCpReach(e.target.value)}
                  placeholder="1.2M impressions"
                />
              </Field>
              <Field label="Engagement">
                <Input
                  value={cpEngagement}
                  onChange={(e) => setCpEngagement(e.target.value)}
                  placeholder="6.8% avg"
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Brief">
                  <Textarea
                    value={cpBrief}
                    onChange={(e) => setCpBrief(e.target.value)}
                    placeholder="What the campaign covered…"
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Testimonial">
                  <Textarea
                    value={cpTestimonial}
                    onChange={(e) => setCpTestimonial(e.target.value)}
                    placeholder="What the brand said about working with you…"
                  />
                </Field>
              </div>
            </div>
            <div className="mt-3">
              <Button onClick={submitCampaign} disabled={!cpBrand.trim()}>
                <Plus size={16} /> Log Campaign
              </Button>
            </div>
          </Card>
        </Accordion>

        {/* ===== Section E — Contact & Outreach Details ===== */}
        <Accordion
          title="Contact & Outreach Details"
          subtitle="How brands get in touch"
          icon={<Mail size={18} />}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Business email" required>
              <Input
                type="email"
                value={profile.contact.email}
                onChange={(e) =>
                  update((p) => ({ ...p, contact: { ...p.contact, email: e.target.value } }))
                }
                placeholder="hello@creator.com"
              />
            </Field>
            <Field label="Telephone" hint="Optional">
              <Input
                value={profile.contact.phone ?? ''}
                onChange={(e) =>
                  update((p) => ({ ...p, contact: { ...p.contact, phone: e.target.value } }))
                }
                placeholder="+1 555 000 0000"
              />
            </Field>
            <Field label="Talent manager" hint="Optional">
              <Input
                value={profile.contact.manager ?? ''}
                onChange={(e) =>
                  update((p) => ({ ...p, contact: { ...p.contact, manager: e.target.value } }))
                }
                placeholder="Manager name / agency"
              />
            </Field>
            <Field label="Personal website">
              <Input
                value={profile.contact.website}
                onChange={(e) =>
                  update((p) => ({ ...p, contact: { ...p.contact, website: e.target.value } }))
                }
                placeholder="https://yoursite.com"
              />
            </Field>
          </div>
        </Accordion>

        {/* ===== Section F — Page Appearance & Personal Branding ===== */}
        <Accordion
          title="Page Appearance & Personal Branding"
          subtitle="Layout, color palette and typography"
          icon={<Palette size={18} />}
        >
          {/* Layout template */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-[var(--ck-text)]">Layout template</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {LAYOUT_OPTIONS.map((opt) => {
                const active = profile.appearance.layout === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() =>
                      update((p) => ({
                        ...p,
                        appearance: { ...p.appearance, layout: opt.value },
                      }))
                    }
                    className={cn(
                      'rounded-xl border p-4 text-left transition-all',
                      active
                        ? 'border-[var(--ck-accent)] bg-[var(--ck-primary-soft)] ring-2 ring-[var(--ck-accent)]'
                        : 'border-[var(--ck-border)] bg-[var(--ck-surface)] hover:bg-[var(--ck-surface-2)]'
                    )}
                  >
                    <span className="block text-sm font-semibold text-[var(--ck-text)]">
                      {opt.label}
                    </span>
                    <span className="mt-1 block text-xs text-[var(--ck-text-muted)]">
                      {opt.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Palette */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-[var(--ck-text)]">Color palette</h3>
            <div className="flex flex-wrap gap-3">
              {PALETTE_OPTIONS.map((opt) => {
                const active = profile.appearance.palette === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() =>
                      update((p) => ({
                        ...p,
                        appearance: { ...p.appearance, palette: opt.value },
                      }))
                    }
                    className={cn(
                      'flex items-center gap-2 rounded-xl border px-3 py-2 transition-all',
                      active
                        ? 'border-[var(--ck-accent)] bg-[var(--ck-primary-soft)] ring-2 ring-[var(--ck-accent)]'
                        : 'border-[var(--ck-border)] bg-[var(--ck-surface)] hover:bg-[var(--ck-surface-2)]'
                    )}
                  >
                    <span
                      className="h-5 w-5 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: opt.swatch }}
                    />
                    <span className="text-sm font-medium text-[var(--ck-text)]">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Typography */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-[var(--ck-text)]">Typography</h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FONT_OPTIONS.map((opt) => {
                const active = profile.appearance.font === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() =>
                      update((p) => ({
                        ...p,
                        appearance: { ...p.appearance, font: opt.value },
                      }))
                    }
                    className={cn(
                      'rounded-xl border p-4 text-left transition-all',
                      active
                        ? 'border-[var(--ck-accent)] bg-[var(--ck-primary-soft)] ring-2 ring-[var(--ck-accent)]'
                        : 'border-[var(--ck-border)] bg-[var(--ck-surface)] hover:bg-[var(--ck-surface-2)]'
                    )}
                  >
                    <span className="block text-xs font-medium text-[var(--ck-text-muted)]">
                      {opt.label}
                    </span>
                    <span
                      className="mt-1 block text-lg text-[var(--ck-text)]"
                      style={{ fontFamily: opt.css }}
                    >
                      The quick brown fox
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Accordion>
      </div>
    </div>
  );
}
