import type { FontId, LayoutTemplate, PaletteId, PlatformId } from './types';

// --- Number / time formatting ----------------------------------------------
export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}K`;
  return `${n}`;
}

export function money(n: number): string {
  return `$${n.toLocaleString('en-US')}`;
}

export function duration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, '0')}s`;
}

export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// --- Option lists used by selectors ----------------------------------------
export const PLATFORM_OPTIONS: { value: PlatformId; label: string }[] = [
  { value: 'youtube', label: 'YouTube' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'cross', label: 'Cross-Platform Bundle' },
];

export const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000 – $50,000',
  '$50,000+',
];

export const FOLLOWER_BRACKETS = [
  { value: '10k-50k', label: '10K – 50K' },
  { value: '50k-250k', label: '50K – 250K' },
  { value: '250k-1m', label: '250K – 1M' },
];

export const LAYOUT_OPTIONS: { value: LayoutTemplate; label: string; hint: string }[] = [
  { value: 'classic', label: 'Classic Tabbed Flow', hint: 'Sectioned tabs, one focus at a time' },
  { value: 'bento', label: 'Modern Bento Grid', hint: 'Dense card grid, everything at a glance' },
  { value: 'asymmetric', label: 'Asymmetric Split Screen', hint: 'Sticky profile rail + scrolling content' },
];

export const PALETTE_OPTIONS: { value: PaletteId; label: string; swatch: string }[] = [
  { value: 'slate', label: 'Modern Slate', swatch: '#334155' },
  { value: 'sunset', label: 'Sunset Warmth', swatch: '#ea580c' },
  { value: 'emerald', label: 'Emerald Forest', swatch: '#059669' },
  { value: 'ocean', label: 'Ocean Breeze', swatch: '#0284c7' },
  { value: 'orchid', label: 'Royal Orchid', swatch: '#9333ea' },
];

export const FONT_OPTIONS: { value: FontId; label: string; css: string }[] = [
  { value: 'inter', label: 'Inter', css: "'Inter', system-ui, sans-serif" },
  { value: 'georgia', label: 'Georgia', css: 'Georgia, serif' },
  { value: 'outfit', label: 'Outfit', css: "'Outfit', system-ui, sans-serif" },
  { value: 'mono', label: 'JetBrains Mono', css: "'JetBrains Mono', monospace" },
];

export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}
