import { useState } from 'react';
import { Mail, Phone, UserRound, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store';
import { Card, Button, Field, Input, Textarea, Select, SectionHeading } from '../ui';
import { PLATFORM_OPTIONS, BUDGET_OPTIONS } from '../lib';

export function PitchSection() {
  const { profile, addProposal } = useStore();
  const { contact } = profile;

  const initialForm = {
    senderName: '',
    senderEmail: '',
    senderCompany: '',
    platform: PLATFORM_OPTIONS[0].value as string,
    budget: BUDGET_OPTIONS[0],
    message: '',
  };

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.senderName.trim() || !form.senderEmail.trim() || !form.senderCompany.trim()) {
      setError('Please fill in your name, company email, and brand name.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please describe your campaign proposal & goals.');
      return;
    }
    setError('');
    const platformLabel =
      PLATFORM_OPTIONS.find((p) => p.value === form.platform)?.label ?? form.platform;
    addProposal({
      senderName: form.senderName.trim(),
      senderCompany: form.senderCompany.trim(),
      senderEmail: form.senderEmail.trim(),
      campaignType: platformLabel,
      budget: form.budget,
      message: form.message.trim(),
    });
    setSubmitted(true);
  };

  const reset = () => {
    setForm(initialForm);
    setError('');
    setSubmitted(false);
  };

  return (
    <div>
      <SectionHeading
        eyebrow="Let's Collaborate"
        title="Send Sponsorship Pitch"
        sub="Share your brand and campaign goals — proposals land directly in the creator's inbox."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* LEFT — direct contact */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-base font-semibold text-[var(--ck-text)]">Direct contact</h3>
          <p className="mt-1 text-sm text-[var(--ck-text-muted)]">
            Prefer to reach out yourself? Use the details below.
          </p>

          <div className="mt-5 space-y-4">
            <ContactRow icon={<Mail size={18} />} label="Business email">
              <a
                href={`mailto:${contact.email}`}
                className="text-sm font-medium text-[var(--ck-accent)] hover:underline"
              >
                {contact.email}
              </a>
            </ContactRow>

            {contact.phone && (
              <ContactRow icon={<Phone size={18} />} label="Phone">
                <span className="text-sm font-medium text-[var(--ck-text)]">{contact.phone}</span>
              </ContactRow>
            )}

            {contact.manager && (
              <ContactRow icon={<UserRound size={18} />} label="Talent manager">
                <span className="text-sm font-medium text-[var(--ck-text)]">{contact.manager}</span>
              </ContactRow>
            )}
          </div>

          <p className="mt-6 rounded-xl bg-[var(--ck-surface-2)] px-4 py-3 text-xs text-[var(--ck-text-muted)]">
            We typically respond to sponsorship pitches within 1–2 business days.
          </p>
        </Card>

        {/* RIGHT — proposal form */}
        <Card className="p-6 lg:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--ck-primary-soft)] text-[var(--ck-accent)]">
                <CheckCircle2 size={28} />
              </span>
              <h3 className="mt-4 text-xl font-bold text-[var(--ck-text)]">Pitch sent!</h3>
              <p className="mt-2 max-w-sm text-sm text-[var(--ck-text-muted)]">
                Your proposal landed in the creator's inbox. You'll hear back soon — keep an eye on
                your email.
              </p>
              <Button variant="outline" onClick={reset} className="mt-6">
                Send another
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Your Name" required>
                  <Input
                    value={form.senderName}
                    onChange={(e) => set('senderName', e.target.value)}
                    placeholder="Jane Doe"
                  />
                </Field>
                <Field label="Company Email" required>
                  <Input
                    type="email"
                    value={form.senderEmail}
                    onChange={(e) => set('senderEmail', e.target.value)}
                    placeholder="jane@brand.com"
                  />
                </Field>
              </div>

              <Field label="Brand/Company Name" required>
                <Input
                  value={form.senderCompany}
                  onChange={(e) => set('senderCompany', e.target.value)}
                  placeholder="Acme Inc."
                />
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Platform of Interest">
                  <Select
                    value={form.platform}
                    onChange={(e) => set('platform', e.target.value)}
                    options={PLATFORM_OPTIONS}
                  />
                </Field>
                <Field label="Budget Allocation">
                  <Select
                    value={form.budget}
                    onChange={(e) => set('budget', e.target.value)}
                    options={BUDGET_OPTIONS.map((b) => ({ value: b, label: b }))}
                  />
                </Field>
              </div>

              <Field label="Campaign Proposal & Goals" required>
                <Textarea
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  placeholder="Tell us about your brand, campaign goals, timeline, and deliverables…"
                />
              </Field>

              {error && <p className="text-sm text-rose-500">{error}</p>}

              <Button type="submit" className="w-full">
                <Send size={16} />
                Send Sponsorship Pitch
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--ck-primary-soft)] text-[var(--ck-accent)]">
        {icon}
      </span>
      <div className="min-w-0">
        <span className="block text-xs text-[var(--ck-text-muted)]">{label}</span>
        {children}
      </div>
    </div>
  );
}
