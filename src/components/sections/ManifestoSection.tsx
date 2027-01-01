import { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn, parallaxVars, staggerDelay } from '@/lib/utils';

const FACT_PARALLAX: ReadonlyArray<readonly [number, number]> = [
  [14, -10],
  [28, -18],
  [42, -26],
];

interface TokenWord {
  text: string;
  accent?: boolean;
}

export function ManifestoSection() {
  const { copy, pick } = useLanguage();
  const reducedMotion = useReducedMotion();
  const statementRef = useRef<HTMLParagraphElement>(null);
  const [progress, setProgress] = useState(1);

  const words = useMemo<TokenWord[]>(() => {
    const before = copy.manifesto.beforeAccent
      .trim()
      .split(/\s+/)
      .map((text) => ({ text }));
    const accent = [{ text: copy.manifesto.accentWord, accent: true }];
    const after = copy.manifesto.afterAccent
      .trim()
      .split(/\s+/)
      .map((text) => ({ text }));
    return [...before, ...accent, ...after];
  }, [copy.manifesto]);

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    let frameId: number | null = null;

    const updateProgress = () => {
      frameId = null;
      const el = statementRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Reveal smoothly from 88% viewport entry to 30% viewport height
      const start = vh * 0.88;
      const end = vh * 0.28;
      const ratio = (start - rect.top) / (start - end);
      setProgress(Math.max(0.12, Math.min(1, ratio)));
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    frameId = window.requestAnimationFrame(updateProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [reducedMotion]);

  const effectiveProgress = reducedMotion ? 1 : progress;

  return (
    <section
      id="about"
      className="relative z-20 bg-bg-canvas pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Word-by-word scroll-reveal editorial statement */}
        <p
          ref={statementRef}
          className="max-w-[92%] text-[clamp(1.85rem,4.5vw,4.35rem)] leading-[1.15] font-semibold tracking-[-0.028em] text-text-primary"
        >
          {words.map((word, index) => {
            const threshold = index / words.length;
            const revealed = reducedMotion || effectiveProgress >= threshold;
            return (
              <span
                key={`${word.text}-${index}`}
                className={cn(
                  'inline-block transition-opacity duration-300 ease-[var(--ease-editorial)]',
                  word.accent
                    ? 'font-serif text-[1.15em] font-normal italic text-accent'
                    : 'text-text-primary',
                  revealed ? 'opacity-100' : 'opacity-40',
                )}
              >
                {word.text}
                {index < words.length - 1 ? '\u00A0' : ''}
              </span>
            );
          })}
        </p>

        {/* Bio + 3 verified facts with subtle desktop editorial parallax */}
        <div
          className="parallax-stage-manifesto mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:items-start"
          data-parallax-stage="cover"
        >
          <p
            className="parallax-manifesto-layer text-base leading-relaxed text-text-secondary lg:col-span-5"
            data-parallax="cover-layer"
            data-px-from="16"
            data-px-to="-16"
            style={parallaxVars(16, -16)}
          >
            {copy.manifesto.bio}
          </p>

          <div className="grid grid-cols-1 gap-6 border-t border-border-hairline pt-6 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:pt-0">
            {PROFILE.facts.map((fact, idx) => {
              const [fromPx, toPx] = FACT_PARALLAX[idx] ?? [16, -12];
              return (
                <div
                  key={fact.label.en}
                  className="parallax-manifesto-layer"
                  data-parallax="cover-layer"
                  data-px-from={String(fromPx)}
                  data-px-to={String(toPx)}
                  style={parallaxVars(fromPx, toPx)}
                >
                  <div
                    data-reveal=""
                    style={staggerDelay(idx)}
                    className="border-l border-border-hairline pl-5"
                  >
                    <p className="text-xs font-medium text-text-muted">{pick(fact.label)}</p>
                    <p className="mt-1.5 text-base font-bold tracking-[-0.015em] text-text-primary">
                      {pick(fact.value)}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {pick(fact.detail)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Concise Journey Timeline from verified CV */}
        <div className="mt-14 border-t border-border-hairline pt-10">
          <h2 className="pb-6 text-sm font-semibold text-text-muted">
            {copy.manifesto.journeyKicker}
          </h2>
          <ul className="divide-y divide-border-hairline">
            {PROFILE.experiences.map((exp, idx) => (
              <li
                key={`${exp.organization}-${exp.period.en}`}
                data-reveal=""
                style={staggerDelay(idx)}
                className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="font-mono text-xs font-medium text-text-muted md:col-span-3">
                  {pick(exp.period)}
                </span>
                <div className="md:col-span-4">
                  <p className="text-base font-bold text-text-primary">{exp.organization}</p>
                  <p className="text-sm font-medium text-accent">{pick(exp.role)}</p>
                </div>
                <p className="text-sm leading-relaxed text-text-secondary md:col-span-5">
                  {pick(exp.summary)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
