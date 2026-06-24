import { Youtube, Linkedin, Instagram, Music2, Layers } from 'lucide-react';
import type { PlatformId } from './types';

interface PlatformMeta {
  label: string;
  color: string; // brand-ish accent for the icon chip
  Icon: typeof Youtube;
}

export const PLATFORM_META: Record<PlatformId, PlatformMeta> = {
  youtube: { label: 'YouTube', color: '#ef4444', Icon: Youtube },
  linkedin: { label: 'LinkedIn', color: '#0a66c2', Icon: Linkedin },
  instagram: { label: 'Instagram', color: '#d6249f', Icon: Instagram },
  tiktok: { label: 'TikTok', color: '#111827', Icon: Music2 },
  cross: { label: 'Cross-Platform', color: '#6366f1', Icon: Layers },
};

export function PlatformIcon({
  platform,
  size = 18,
  className,
}: {
  platform: PlatformId;
  size?: number;
  className?: string;
}) {
  const { Icon } = PLATFORM_META[platform];
  return <Icon size={size} className={className} />;
}

export function PlatformChip({ platform, size = 36 }: { platform: PlatformId; size?: number }) {
  const meta = PLATFORM_META[platform];
  const { Icon } = meta;
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl text-white shrink-0"
      style={{ width: size, height: size, backgroundColor: meta.color }}
    >
      <Icon size={size * 0.5} />
    </span>
  );
}
