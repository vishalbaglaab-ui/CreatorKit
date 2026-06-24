import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from './lib';

// --- Card -------------------------------------------------------------------
export function Card({
  children,
  className,
  id,
  as: As = 'div',
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: 'div' | 'section' | 'article';
}) {
  return (
    <As
      id={id}
      className={cn(
        'rounded-2xl border bg-[var(--ck-surface)] border-[var(--ck-border)]',
        className
      )}
    >
      {children}
    </As>
  );
}

// --- Button -----------------------------------------------------------------
type BtnVariant = 'primary' | 'ghost' | 'outline' | 'subtle';
export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className,
  disabled,
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: BtnVariant;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
  title?: string;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ck-ring)]';
  const variants: Record<BtnVariant, string> = {
    primary:
      'bg-[var(--ck-primary)] text-[var(--ck-primary-fg)] hover:opacity-90 shadow-sm active:scale-[.98]',
    ghost: 'text-[var(--ck-text)] hover:bg-[var(--ck-surface-2)]',
    outline:
      'border border-[var(--ck-border)] text-[var(--ck-text)] hover:bg-[var(--ck-surface-2)]',
    subtle: 'bg-[var(--ck-primary-soft)] text-[var(--ck-text)] hover:opacity-90',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={cn(base, variants[variant], className)}
    >
      {children}
    </button>
  );
}

// --- Badge ------------------------------------------------------------------
export function Badge({
  children,
  className,
  tone = 'default',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'default' | 'accent' | 'success' | 'warn' | 'danger';
}) {
  const tones: Record<string, string> = {
    default: 'bg-[var(--ck-surface-2)] text-[var(--ck-text-muted)]',
    accent: 'bg-[var(--ck-primary-soft)] text-[var(--ck-text)]',
    success: 'bg-emerald-100 text-emerald-700',
    warn: 'bg-amber-100 text-amber-700',
    danger: 'bg-rose-100 text-rose-700',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

// --- Labeled form field -----------------------------------------------------
export function Field({
  label,
  children,
  hint,
  required,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[var(--ck-text)]">
        {label} {required && <span className="text-rose-500">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-[var(--ck-text-muted)]">{hint}</span>}
    </label>
  );
}

const inputBase =
  'w-full rounded-xl border border-[var(--ck-border)] bg-[var(--ck-surface)] px-3.5 py-2.5 text-sm text-[var(--ck-text)] placeholder:text-[var(--ck-text-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ck-ring)]';

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(inputBase, props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(inputBase, 'min-h-[96px] resize-y', props.className)} />;
}

export function Select({
  options,
  className,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & {
  options: { value: string; label: string }[];
}) {
  return (
    <select {...rest} className={cn(inputBase, 'appearance-none pr-9', className)}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

// --- Accordion section (admin editor) --------------------------------------
export function Accordion({
  title,
  subtitle,
  icon,
  children,
  defaultOpen = false,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left hover:bg-[var(--ck-surface-2)] transition-colors"
      >
        {icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
            {icon}
          </span>
        )}
        <span className="flex-1">
          <span className="block font-semibold text-[var(--ck-text)]">{title}</span>
          {subtitle && (
            <span className="block text-xs text-[var(--ck-text-muted)]">{subtitle}</span>
          )}
        </span>
        <ChevronDown
          size={18}
          className={cn('text-[var(--ck-text-muted)] transition-transform', open && 'rotate-180')}
        />
      </button>
      {open && (
        <div className="border-t border-[var(--ck-border)] px-5 py-5 space-y-4">{children}</div>
      )}
    </Card>
  );
}

// --- Section heading (public) ----------------------------------------------
export function SectionHeading({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ck-accent)]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-bold text-[var(--ck-text)]">{title}</h2>
      {sub && <p className="mt-1 text-[var(--ck-text-muted)]">{sub}</p>}
    </div>
  );
}

// --- Horizontal bar (for breakdowns) ---------------------------------------
export function Bar({ value, max, color }: { value: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--ck-surface-2)]">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${pct}%`, backgroundColor: color || 'var(--ck-primary)' }}
      />
    </div>
  );
}
