import { Columns2, Monitor, Smartphone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Project } from '@/lib/types';
import { cn, parallaxVars } from '@/lib/utils';

type PreviewMode = 'split' | 'desktop' | 'mobile';

interface JavaraDeviceShowcaseProps {
  project: Project;
  interactive?: boolean;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function JavaraDeviceShowcase({ project, interactive = false }: JavaraDeviceShowcaseProps) {
  const { copy, pick } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [mode, setMode] = useState<PreviewMode>('split');

  if (project.media.desktopCover && !interactive) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border-hairline bg-bg-subtle p-4 sm:p-8">
        <img
          src={project.media.desktopCover}
          alt={pick(project.media.coverAlt)}
          width={1280}
          height={720}
          loading="lazy"
          className="w-full rounded-xl border border-border-hairline object-cover shadow-sm"
        />
      </div>
    );
  }

  const desktopFrame = (
    <div className="overflow-hidden rounded-xl border border-border-hairline bg-javara-paper shadow-sm">
      <div className="flex items-center justify-between border-b border-border-hairline/80 bg-bg-surface/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border-hairline" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-hairline" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-hairline" />
        </div>
        <span className="font-mono text-[11px] text-text-muted">asah-a26-cs286.web.app</span>
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-text-muted">
          {copy.work.desktopLabel}
        </span>
      </div>

      <div className="overflow-hidden bg-javara-paper">
        {project.media.desktopCover ? (
          <img
            src={project.media.desktopCover}
            alt={pick(project.media.coverAlt)}
            width={1008}
            height={640}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <div className="space-y-5 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-javara-accent">
                {project.publicTitle ?? project.title} · {project.year}
              </span>
              <span className="rounded-full border border-javara-accent/25 bg-bg-surface px-3 py-1 font-mono text-[11px] text-javara-accent">
                ID | EN
              </span>
            </div>

            <div className="space-y-2">
              <p className="font-serif text-2xl leading-tight text-javara-ink sm:text-4xl">
                {pick(project.subtitle)}
              </p>
              <p className="max-w-xl text-xs leading-relaxed text-text-secondary sm:text-sm">
                {pick(project.context)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const mobileFrame = (
    <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border-2 border-text-primary bg-javara-paper shadow-md">
      <div className="flex items-center justify-between border-b border-border-hairline px-3.5 py-2.5">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent">
          {copy.work.mobileLabel}
        </span>
        <span className="h-1.5 w-8 rounded-full bg-border-hairline" aria-hidden="true" />
      </div>
      <div className="space-y-3.5 p-4">
        <span className="inline-block rounded-full bg-success-bg px-2.5 py-0.5 font-mono text-[10px] font-medium text-success">
          CHECK-IN PASS
        </span>
        <p className="text-sm leading-snug font-bold text-javara-ink">
          {copy.work.mobilePreviewTitle}
        </p>
        <div className="space-y-2.5 rounded-xl border border-border-hairline bg-bg-surface p-3.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-text-muted">
            <span>PASS CODE</span>
            <span className="font-semibold text-javara-ink">JVR-2026</span>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-text-muted">
            <span>TARGET TOUCH</span>
            <span className="font-semibold text-success">≥ 44px WCAG AA</span>
          </div>
          <div className="h-8 rounded-lg bg-javara-accent/90" aria-hidden="true" />
        </div>
      </div>
    </div>
  );

  const modeOptions: Array<{ id: PreviewMode; label: string; icon: typeof Columns2 }> = [
    { id: 'split', label: copy.work.modeSplit, icon: Columns2 },
    { id: 'desktop', label: copy.work.modeDesktop, icon: Monitor },
    { id: 'mobile', label: copy.work.modeMobile, icon: Smartphone },
  ];

  return (
    <div className="space-y-4">
      {interactive ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-text-muted">
            {copy.work.viewModeLabel}
          </span>
          <div
            role="group"
            aria-label={copy.work.viewModeLabel}
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border-hairline bg-bg-surface p-1"
          >
            {modeOptions.map((opt) => {
              const Icon = opt.icon;
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMode(opt.id)}
                  className={cn(
                    'relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3.5 font-mono text-xs font-medium transition-colors',
                    active ? 'text-accent' : 'text-text-muted hover:text-text-primary',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'showcase-mode-pill'}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-accent-soft"
                    />
                  ) : null}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div
        role="img"
        aria-label={pick(project.media.coverAlt)}
        data-parallax-stage="cover"
        className="parallax-stage-showcase relative overflow-clip rounded-2xl border border-border-hairline bg-bg-subtle p-4 sm:p-7 lg:px-9 lg:py-11"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={interactive ? mode : 'split'}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          >
            {!interactive || mode === 'split' ? (
              <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12">
                <div
                  className="parallax-showcase-layer lg:col-span-9"
                  data-parallax="cover-layer"
                  data-px-from="16"
                  data-px-to="-16"
                  style={parallaxVars(16, -16)}
                >
                  {desktopFrame}
                </div>
                <div
                  className="parallax-showcase-layer hidden lg:col-span-3 lg:block"
                  data-parallax="cover-layer"
                  data-px-from="52"
                  data-px-to="-52"
                  style={parallaxVars(52, -52)}
                >
                  {mobileFrame}
                </div>
              </div>
            ) : mode === 'desktop' ? (
              <div className="mx-auto max-w-5xl">{desktopFrame}</div>
            ) : (
              <div className="py-2">{mobileFrame}</div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
