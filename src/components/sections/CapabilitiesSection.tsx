import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { CapabilitySpecimen } from '@/components/sections/CapabilitySpecimen';
import { Badge } from '@/components/ui/badge';
import { CAPABILITIES } from '@/data/capabilities';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn, parallaxVars } from '@/lib/utils';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CapabilitiesSection() {
  const { copy, pick } = useLanguage();
  const reducedMotion = useReducedMotion();
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState<string>(CAPABILITIES[0].index);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activePos = Math.max(
    0,
    CAPABILITIES.findIndex((c) => c.index === activeIndex),
  );
  const activeCap = CAPABILITIES[activePos] ?? CAPABILITIES[0];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const total = CAPABILITIES.length;
    let nextPos = activePos;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      nextPos = (activePos + 1) % total;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      nextPos = (activePos - 1 + total) % total;
    } else if (event.key === 'Home') {
      event.preventDefault();
      nextPos = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      nextPos = total - 1;
    } else {
      return;
    }

    const nextCap = CAPABILITIES[nextPos];
    if (nextCap) {
      setActiveIndex(nextCap.index);
      tabRefs.current[nextPos]?.focus();
    }
  };

  return (
    <section id="capabilities" className="bg-bg-canvas py-20 sm:py-24 lg:py-28">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="pb-10 lg:pb-12">
          <h2
            className="parallax-drift text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em] text-text-primary"
            data-parallax="drift"
            data-px-from="16"
            data-px-to="-12"
            style={parallaxVars(16, -12)}
          >
            {copy.capabilities.headingPrefix}
            <span className="font-serif text-[1.15em] font-normal italic text-accent">
              {copy.capabilities.headingAccent}
            </span>
          </h2>
        </div>

        {/* Split Interactive Showcase: Fixed-Height Left Index (Zero Layout Shift) + Right Interactive Stage */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN: Fixed-Height Capability Selector List (Zero Height Jump / Zero Flicker) */}
          <div
            role="tablist"
            aria-label={copy.capabilities.tabListLabel}
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="divide-y divide-border-hairline border-y border-border-hairline lg:col-span-5"
          >
            {CAPABILITIES.map((cap, idx) => {
              const isSelected = cap.index === activeCap.index;
              const tabId = `${baseId}-tab-${cap.index}`;
              const panelId = `${baseId}-panel`;

              return (
                <div
                  key={cap.index}
                  onMouseEnter={() => setActiveIndex(cap.index)}
                  className="relative"
                >
                  {isSelected ? (
                    <motion.div
                      layoutId={reducedMotion ? undefined : 'capability-active-row'}
                      transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-accent-soft/85"
                    >
                      <span className="absolute inset-y-0 left-0 w-[3px] bg-accent" />
                    </motion.div>
                  ) : null}

                  <button
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(cap.index)}
                    className="relative z-10 flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left sm:px-5 lg:min-h-24 lg:py-6"
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={cn(
                          'mt-1 font-mono text-xs font-semibold tracking-[0.08em] transition-colors lg:mt-1.5',
                          isSelected ? 'text-accent' : 'text-text-muted',
                        )}
                      >
                        {cap.index}
                      </span>

                      <div className="space-y-1">
                        <span
                          className={cn(
                            'block text-base leading-snug font-bold tracking-[-0.02em] transition-colors sm:text-xl xl:text-2xl',
                            isSelected ? 'text-accent' : 'text-text-primary',
                          )}
                        >
                          {pick(cap.title)}
                        </span>
                        <span className="hidden text-sm leading-snug text-text-secondary lg:block">
                          {pick(cap.summary)}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={cn(
                        'h-5 w-5 shrink-0 transition-transform duration-200',
                        isSelected ? 'translate-x-1 text-accent' : 'text-text-muted/70',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: Single Elevated Interactive Specimen & Detail Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <div
              id={`${baseId}-panel`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${activeCap.index}`}
              className="overflow-hidden rounded-3xl border border-border-hairline bg-bg-surface shadow-xs"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCap.index}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                >
                  {/* Live Craft Specimen Area */}
                  <div className="min-h-[250px] border-b border-border-hairline bg-bg-canvas/70 p-5 sm:min-h-[275px] sm:p-7">
                    <CapabilitySpecimen index={activeCap.index} />
                  </div>

                  {/* Editorial Detail, Stack & Real Project Proof */}
                  <div className="space-y-6 p-5 sm:p-7">
                    <div className="space-y-2.5">
                      <h3 className="text-xl font-bold tracking-[-0.02em] text-text-primary sm:text-2xl">
                        {pick(activeCap.title)}
                      </h3>
                      <p className="max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                        {pick(activeCap.description)}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-text-muted">
                        {copy.capabilities.toolsLabel}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {activeCap.tools.map((tool) => (
                          <li key={tool}>
                            <Badge variant="default" className="bg-bg-canvas">
                              {tool}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-border-hairline pt-5 sm:flex-row sm:items-center">
                      <p className="text-xs leading-relaxed font-medium text-text-muted">
                        {pick(activeCap.proof)}
                      </p>
                      <Link
                        to="/work/javara-events"
                        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                      >
                        <span>{copy.capabilities.viewCaseStudy}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
