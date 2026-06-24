import { Heart, MessageCircle, ExternalLink, FileText, FileArchive, Download } from 'lucide-react';
import { useStore } from '../store';
import { Card, Badge, Button, SectionHeading } from '../ui';
import { compact } from '../lib';
import { PlatformChip, PLATFORM_META } from '../platforms';

export function FeaturedMediaSection() {
  const { profile } = useStore();
  const featured = profile.featured;
  const mediaKit = profile.mediaKit;

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Proof"
        title="Featured & Media Kit"
        sub="Standout posts and ready-to-share assets for brand partners."
      />

      {/* Featured / embedded social content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {featured.map((f) => (
          <Card key={f.id} className="overflow-hidden">
            <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[var(--ck-primary)] to-[var(--ck-accent)]">
              <PlatformChip platform={f.platform} size={48} />
            </div>
            <div className="p-5">
              <Badge tone="accent">{PLATFORM_META[f.platform].label}</Badge>
              <h3 className="mt-2 font-semibold text-[var(--ck-text)]">{f.title}</h3>
              <p className="mt-1 text-sm text-[var(--ck-text-muted)]">{f.description}</p>
              <div className="mt-4 flex items-center gap-4 text-sm text-[var(--ck-text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Heart size={16} />
                  {compact(f.likes)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MessageCircle size={16} />
                  {compact(f.comments)}
                </span>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex items-center gap-1 font-semibold text-[var(--ck-accent)] hover:opacity-90"
                >
                  View
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Media kit downloadable assets */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-[var(--ck-text)]">Media Kit</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {mediaKit.map((a) => {
            const Icon = a.fileType === 'PDF' ? FileText : FileArchive;
            return (
              <Card key={a.id} className="p-4 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--ck-primary-soft)] text-[var(--ck-text)]">
                  <Icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-[var(--ck-text)]">{a.title}</span>
                    <Badge>{a.fileType}</Badge>
                  </div>
                  <p className="truncate text-xs text-[var(--ck-text-muted)]">
                    {a.filename} · {a.size}
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="shrink-0 px-3 py-1.5"
                  onClick={() => alert('Downloading ' + a.filename + ' (demo)')}
                >
                  <Download size={16} />
                  Download
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
