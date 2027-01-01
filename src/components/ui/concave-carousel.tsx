import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

export interface CarouselSlide {
  id: string;
  src: string;
  title: string;
  caption: string;
  badge?: string;
}

export interface ConcaveCarouselProps {
  slides: CarouselSlide[];
  ariaLabel: string;
  prevLabel: string;
  nextLabel: string;
  expandLabel: string;
  closeLabel: string;
  dragHint: string;
  className?: string;
}

function wrapIndex(index: number, count: number): number {
  return ((index % count) + count) % count;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Full-bleed 3D Concave Cylindrical Carousel with Optical Edge Blur,
 * Cobalt Liquid-Glass Edge Vignette, Inertial Drag Physics, Velocity Motion Feel,
 * and Click-to-Focus Native `<dialog>` Lightbox.
 *
 * Zero external dependencies — runs on compositor-friendly 3D transforms,
 * stops rAF completely when settled, and degrades cleanly under `prefers-reduced-motion`.
 */
export function ConcaveCarousel({
  slides,
  ariaLabel,
  prevLabel,
  nextLabel,
  expandLabel,
  closeLabel,
  dragHint,
  className,
}: ConcaveCarouselProps) {
  const reducedMotion = useReducedMotion();
  const count = slides.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Continuous physics state stored in refs for silky 120fps rAF updates with zero React re-render jank
  const physicsRef = useRef({
    pos: 0,
    target: 0,
    vel: 0,
    dragging: false,
    captured: false,
    pointerId: -1,
    downSlideIdx: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    dragDist: 0,
    stepPx: 760,
    rafId: 0,
  });

  // Read live pixel step directly from CSS-sized slide for responsive pointer-drag sensitivity
  const measureStepPx = useCallback(() => {
    const stageW = stageRef.current?.clientWidth ?? 1280;
    const firstSlideW = cardRefs.current[0]?.offsetWidth ?? Math.round(stageW * 0.52);
    const gap = stageW < 640 ? 14 : stageW < 1024 ? 24 : 34;
    const nextStep = Math.max(240, firstSlideW + gap);
    physicsRef.current.stepPx = nextStep;
    return nextStep;
  }, []);

  // Apply 3D Concave Cylindrical Arc + Optical Edge Blur + Velocity Feel directly to slide DOM nodes.
  // Horizontal spacing uses CSS `var(--slide-step)` so viewport resizes update synchronously on frame 0.
  const renderSlides = useCallback(
    (pos: number, vel: number) => {
      if (count === 0) return;

      const stageW = stageRef.current?.clientWidth ?? 1280;
      const isCompact = stageW < 640;
      const maxRotate = isCompact ? 11 : 17;
      const depthCurve = isCompact ? 18 : 64;
      const velBlur = reducedMotion ? 0 : Math.min(2.2, Math.abs(vel) * 0.65);
      const velSkew = reducedMotion ? 0 : Math.max(-4.5, Math.min(4.5, vel * 1.9));

      for (let i = 0; i < count; i++) {
        const node = cardRefs.current[i];
        if (!node) continue;

        let d = ((i - pos) % count + count) % count;
        if (d > count / 2) d -= count;
        const absD = Math.abs(d);

        if (absD > 2.65) {
          node.style.opacity = '0';
          node.style.visibility = 'hidden';
          node.style.pointerEvents = 'none';
          continue;
        }

        node.style.visibility = 'visible';
        node.style.pointerEvents = absD < 1.85 ? 'auto' : 'none';

        // Cylindrical concave horizontal spacing (tucks flanks gracefully along the curved arc)
        const arcCompression = reducedMotion ? 1 : 1 - 0.05 * Math.min(2.2, absD);
        const txFactor = d * arcCompression;
        const ry = reducedMotion ? 0 : -d * maxRotate;
        const tz = reducedMotion ? 0 : Math.min(2.5, d * d) * depthCurve;
        // Compensate concave +Z perspective zoom so the center card always remains unmistakably largest
        const scale = reducedMotion ? (absD < 0.35 ? 1 : 0.92) : 1 - Math.min(0.2, absD * 0.088);

        // Optical edge blur (center card 100% razor-sharp; flanks & outer edges dissolve smoothly)
        const edgeBlur = reducedMotion
          ? 0
          : absD <= 0.24
            ? 0
            : Math.pow(absD - 0.24, 1.48) * (isCompact ? 1.8 : 2.9);
        const totalBlur = edgeBlur + velBlur;

        const opacity = Math.max(0, Math.min(1, 1 - Math.max(0, absD - 1.25) * 0.68));
        const zIndex = 20 - Math.round(absD * 5);

        node.style.zIndex = String(zIndex);
        node.style.opacity = opacity.toFixed(3);
        node.style.transform = reducedMotion
          ? `translate3d(calc(var(--slide-step) * ${txFactor.toFixed(4)}), 0px, 0px) scale(${scale.toFixed(4)})`
          : `translate3d(calc(var(--slide-step) * ${txFactor.toFixed(4)}), 0px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) skewX(${velSkew.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        node.style.filter = totalBlur > 0.08 ? `blur(${totalBlur.toFixed(2)}px)` : 'none';
        node.dataset.center = absD < 0.25 ? 'true' : 'false';
      }
    },
    [count, reducedMotion],
  );

  // Physics loop (springs smoothly to integer target and halts automatically when settled)
  const startLoop = useCallback(() => {
    const p = physicsRef.current;
    if (p.rafId) return;

    let lastFrame = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;

      if (!p.dragging) {
        if (reducedMotion) {
          p.pos = p.target;
          p.vel = 0;
        } else {
          // Critically-damped editorial spring
          const stiffness = 175;
          const damping = 24;
          const force = (p.target - p.pos) * stiffness;
          p.vel += (force - p.vel * damping) * dt;
          p.pos += p.vel * dt;
        }
      } else {
        // Decay visual velocity smoothly while pointer is held still
        p.vel *= Math.exp(-dt * 12);
      }

      const nearest = wrapIndex(Math.round(p.pos), count);
      setActiveIndex((prev) => (prev === nearest ? prev : nearest));
      renderSlides(p.pos, p.vel);

      const settled =
        !p.dragging && Math.abs(p.target - p.pos) < 0.0012 && Math.abs(p.vel) < 0.004;

      if (settled) {
        p.pos = p.target;
        p.vel = 0;
        renderSlides(p.pos, 0);
        p.rafId = 0;
        return;
      }

      p.rafId = window.requestAnimationFrame(tick);
    };

    p.rafId = window.requestAnimationFrame(tick);
  }, [count, reducedMotion, renderSlides]);

  // Initial layout & responsive ResizeObserver sync (zero React state re-renders on resize)
  useEffect(() => {
    const el = stageRef.current;
    const syncLayout = () => {
      measureStepPx();
      renderSlides(physicsRef.current.pos, physicsRef.current.vel);
    };
    syncLayout();
    if (!el) return undefined;
    const ro = new ResizeObserver(syncLayout);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measureStepPx, renderSlides]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    const p = physicsRef.current;
    return () => {
      if (p.rafId) {
        window.cancelAnimationFrame(p.rafId);
        p.rafId = 0;
      }
    };
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      const p = physicsRef.current;
      p.target = Math.round(p.target) + delta;
      startLoop();
    },
    [startLoop],
  );

  const goToIndex = useCallback(
    (index: number) => {
      const p = physicsRef.current;
      const currentWrapped = wrapIndex(Math.round(p.pos), count);
      let delta = ((index - currentWrapped) % count + count) % count;
      if (delta > count / 2) delta -= count;
      p.target = Math.round(p.pos) + delta;
      startLoop();
    },
    [count, startLoop],
  );

  // Pointer drag / swipe with inertial fling + reliable tap/click resolution
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const p = physicsRef.current;
    const slideEl = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-slide-index]');
    const parsedIdx = slideEl?.dataset.slideIndex ? Number.parseInt(slideEl.dataset.slideIndex, 10) : -1;

    p.dragging = true;
    p.captured = false;
    p.pointerId = event.pointerId;
    p.downSlideIdx = Number.isInteger(parsedIdx) ? parsedIdx : -1;
    p.startX = event.clientX;
    p.startY = event.clientY;
    p.lastX = event.clientX;
    p.lastTime = performance.now();
    p.dragDist = 0;
    p.vel = 0;
    measureStepPx();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging || p.pointerId !== event.pointerId) return;

    const now = performance.now();
    const dx = event.clientX - p.lastX;
    const dt = Math.max(0.008, (now - p.lastTime) / 1000);
    p.lastX = event.clientX;
    p.lastTime = now;
    p.dragDist = Math.hypot(event.clientX - p.startX, event.clientY - p.startY);

    if (!p.captured && p.dragDist > 4) {
      p.captured = true;
      setIsDragging(true);
      try {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      } catch {
        // Ignore if capture is unsupported
      }
      startLoop();
    }

    if (!p.captured) return;

    const deltaSlides = -dx / p.stepPx;
    p.pos += deltaSlides;
    p.target = p.pos;
    const instantVel = deltaSlides / dt;
    p.vel = p.vel * 0.55 + instantVel * 0.45;
    renderSlides(p.pos, p.vel);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging || p.pointerId !== event.pointerId) return;

    const wasCaptured = p.captured;
    const clickedIdx = p.downSlideIdx;
    const dist = p.dragDist;

    p.dragging = false;
    p.captured = false;
    p.pointerId = -1;
    p.downSlideIdx = -1;
    setIsDragging(false);

    if (wasCaptured) {
      try {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
      } catch {
        // Ignore if capture was already released
      }
    }

    // Pure tap / click on a slide (no drag)
    if (event.type === 'pointerup' && dist <= 7 && clickedIdx >= 0) {
      const currentCenter = wrapIndex(Math.round(p.pos), count);
      if (clickedIdx === currentCenter) {
        setLightboxIndex(clickedIdx);
      } else {
        goToIndex(clickedIdx);
      }
      return;
    }

    if (wasCaptured) {
      // Inertial throw snap to nearest slide
      const momentum = reducedMotion ? 0 : Math.max(-2.2, Math.min(2.2, p.vel * 0.22));
      p.target = Math.round(p.pos + momentum);
      startLoop();
    }
  };

  // Horizontal trackpad wheel support (never hijacks vertical page scroll)
  const wheelLockRef = useRef(0);
  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 12) {
      return;
    }
    const now = performance.now();
    if (now - wheelLockRef.current < 260) return;
    wheelLockRef.current = now;
    stepBy(event.deltaX > 0 ? 1 : -1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToIndex(count - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      if (event.target === event.currentTarget) {
        event.preventDefault();
        const currentCenter = wrapIndex(Math.round(physicsRef.current.pos), count);
        setLightboxIndex(currentCenter);
      }
    }
  };

  // Native <dialog> Lightbox sync (defers showModal to next frame so Enter key never clicks the first button inside)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (lightboxIndex !== null && !dialog.open) {
      const frame = window.requestAnimationFrame(() => {
        if (!dialog.open) {
          dialog.showModal();
          closeBtnRef.current?.focus();
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }
    if (lightboxIndex === null && dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [lightboxIndex]);

  const activeSlide = slides[activeIndex] ?? slides[0];
  const lightboxSlide = lightboxIndex !== null ? slides[lightboxIndex] : null;

  return (
    <div className={cn('relative w-full', className)}>
      {/* Interactive 3D Concave Cylindrical Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className={cn(
          'concave-carousel-stage relative flex w-full touch-pan-y items-center justify-center overflow-clip select-none focus-visible:outline-[2.5px] focus-visible:outline-offset-[-3px] focus-visible:outline-accent',
          isDragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
      >
        {/* 3D Perspective Track */}
        <div className="concave-carousel-track relative flex h-full w-full items-center justify-center">
          {slides.map((slide, idx) => {
            const isCenter = idx === activeIndex;
            return (
              <div
                key={slide.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-slide-index={idx}
                className={cn(
                  'concave-slide group/slide absolute inset-0 m-auto overflow-clip rounded-2xl border bg-javara-paper transition-shadow duration-300',
                  isCenter ? 'border-accent/40' : 'border-border-hairline shadow-md',
                )}
              >
                <img
                  src={slide.src}
                  alt={slide.title}
                  width={1008}
                  height={640}
                  draggable={false}
                  loading={idx <= 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="pointer-events-none h-full w-full object-cover object-top"
                />

                {/* Subtle glass expand affordance on hover over active center card */}
                {isCenter ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-bg-surface/25 bg-contrast-bg/80 px-3 py-1.5 font-mono text-[11px] font-medium text-bg-canvas opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover/slide:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>{expandLabel}</span>
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Optical Edge-Blur + Subtle Cobalt Liquid-Glass Refractive Edge Curtains */}
        <div
          aria-hidden="true"
          className="carousel-edge-lens carousel-edge-lens-left pointer-events-none hidden sm:block"
        />
        <div
          aria-hidden="true"
          className="carousel-edge-lens carousel-edge-lens-right pointer-events-none hidden sm:block"
        />
      </div>

      {/* Centered Active Caption, Prev/Next Controls (44x44px), & Tabular Counter */}
      <div className="mx-auto mt-1 flex max-w-2xl flex-col items-center px-4 text-center sm:mt-2">
        <div role="status" aria-live="polite" className="min-h-[3.5rem] space-y-1">
          <p className="text-lg font-bold tracking-[-0.02em] text-text-primary sm:text-xl">
            {activeSlide?.title}
          </p>
          <p className="mx-auto max-w-lg text-sm leading-relaxed text-text-secondary">
            {activeSlide?.caption}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label={prevLabel}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-border-input bg-bg-surface text-text-primary transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <span className="min-w-[4.5rem] font-mono text-xs font-medium tracking-[0.12em] text-text-muted">
            <span className="font-semibold text-accent">{pad2(activeIndex + 1)}</span>
            <span className="mx-1.5 opacity-50">/</span>
            <span>{pad2(count)}</span>
          </span>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label={nextLabel}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-border-input bg-bg-surface text-text-primary transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2.5 hidden font-mono text-[11px] text-text-muted sm:block">{dragHint}</p>
      </div>

      {/* Native <dialog> Click-to-Focus Expand Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={lightboxSlide?.title ?? ariaLabel}
        className="carousel-lightbox"
        onClose={() => setLightboxIndex(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setLightboxIndex(null);
          }
        }}
      >
        {lightboxSlide ? (
          <div className="overflow-hidden rounded-2xl border border-border-hairline bg-bg-surface shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-border-hairline px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-base font-bold tracking-[-0.015em] text-text-primary">
                  {lightboxSlide.title}
                </p>
                <p className="font-mono text-xs text-text-muted">
                  {pad2((lightboxIndex ?? 0) + 1)} / {pad2(count)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={prevLabel}
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : wrapIndex(prev - 1, count),
                    )
                  }
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-border-input text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={nextLabel}
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : wrapIndex(prev + 1, count),
                    )
                  }
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-border-input text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label={closeLabel}
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-border-input text-text-primary transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="bg-bg-subtle p-3 sm:p-5">
              <img
                src={lightboxSlide.src}
                alt={lightboxSlide.title}
                width={1008}
                height={640}
                className="mx-auto max-h-[72dvh] w-auto rounded-xl border border-border-hairline object-contain shadow-sm"
              />
            </div>

            <p className="border-t border-border-hairline px-5 py-3.5 text-sm leading-relaxed text-text-secondary sm:px-6">
              {lightboxSlide.caption}
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
