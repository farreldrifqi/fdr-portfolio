import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { CAPABILITIES } from '@/data/capabilities';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn, parallaxVars, staggerDelay } from '@/lib/utils';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CapabilitiesSection() {
  const { copy, pick } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<string>(CAPABILITIES[0].index);

  return (
    <section
      id="capabilities"
      className="bg-bg-canvas py-20 sm:py-24 lg:py-28"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="pb-10">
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

        <div className="divide-y divide-border-hairline border-y border-border-hairline">
          {CAPABILITIES.map((cap, idx) => {
            const isOpen = activeIndex === cap.index;
            const panelId = `capability-panel-${cap.index}`;

            return (
              <div
                key={cap.index}
                data-reveal=""
                style={staggerDelay(idx)}
                onMouseEnter={() => setActiveIndex(cap.index)}
                className="relative"
              >
                {/* Sliding active highlight backdrop */}
                {isOpen ? (
                  <motion.div
                    layoutId={reducedMotion ? undefined : 'capability-active-bg'}
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-accent-soft/80"
                  />
                ) : null}

                <div className="relative z-10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActiveIndex(cap.index)}
                    className="flex min-h-20 w-full cursor-pointer flex-col items-start justify-between gap-3 px-4 py-6 text-left sm:px-6 lg:flex-row lg:items-center lg:gap-8"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-7">
                      <span
                        className={cn(
                          'font-mono text-xs font-medium tracking-[0.08em] transition-colors',
                          isOpen ? 'text-accent' : 'text-text-muted',
                        )}
                      >
                        {cap.index}
                      </span>
                      <span
                        className={cn(
                          'text-xl font-bold tracking-[-0.02em] transition-colors sm:text-2xl',
                          isOpen ? 'text-accent' : 'text-text-primary',
                        )}
                      >
                        {pick(cap.title)}
                      </span>
                    </div>

                    <div className="flex w-full items-center justify-between gap-4 pl-8 sm:pl-11 lg:w-auto lg:pl-0">
                      <span className="text-sm font-medium text-text-secondary">
                        {pick(cap.summary)}
                      </span>
                      <ArrowUpRight
                        className={cn(
                          'h-5 w-5 shrink-0 transition-transform duration-200',
                          isOpen
                            ? 'translate-x-0.5 -translate-y-0.5 text-accent'
                            : 'text-text-muted',
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        key={panelId}
                        initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-4 px-4 pb-6 pl-12 sm:px-6 sm:pl-[4.75rem]">
                          <p className="max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
                            {pick(cap.description)}
                          </p>
                          <ul className="flex flex-wrap gap-2">
                            {cap.tools.map((tool) => (
                              <li key={tool}>
                                <Badge variant="default" className="bg-bg-surface">
                                  {tool}
                                </Badge>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
