/**
 * Lightweight IntersectionObserver + rAF fallback for browsers without native
 * CSS Scroll-Driven Animations (`animation-timeline: view()` + `animation-range: entry`).
 *
 * On Chrome/Edge 115+, Safari 26+, and Firefox 159+, this module exits immediately
 * so animations run 100% on the native CSS compositor thread with zero JS overhead.
 */

function supportsScrollDrivenAnimations(): boolean {
  if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) {
    return false;
  }
  return CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function parseNumber(value: string | undefined, fallback = 0): number {
  if (!value) return fallback;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function startParallaxFallback(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (supportsScrollDrivenAnimations()) return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const stages = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax-stage]'));
  const standalones = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax="drift"]'));
  if (stages.length === 0 && standalones.length === 0) return () => {};

  const activeTargets = new Set<HTMLElement>();
  let rafId: number | null = null;

  const update = () => {
    rafId = null;
    const vh = window.innerHeight || 1;
    const isDesktop = window.innerWidth >= 1024;

    for (const el of activeTargets) {
      const stageType = el.dataset.parallaxStage;
      const rect = el.getBoundingClientRect();

      if (stageType === 'hero') {
        // exit 0% -> exit 100% as top scrolls from 0 to -height
        const progress = rect.height > 0 ? clamp01(-rect.top / rect.height) : 0;
        const layers = el.querySelectorAll<HTMLElement>('[data-parallax]');
        for (const layer of layers) {
          const kind = layer.dataset.parallax;
          if (kind === 'hero-bg') {
            const y = 110 * progress;
            const scale = 1.08 + 0.05 * progress;
            layer.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          } else if (kind === 'hero-layer') {
            const endPx = isDesktop
              ? parseNumber(layer.dataset.pxEndLg, parseNumber(layer.dataset.pxEndSm, 0))
              : parseNumber(layer.dataset.pxEndSm, 0);
            const y = endPx * progress;
            layer.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
          }
        }
        continue;
      }

      if (stageType === 'footer') {
        // entry 10% -> entry 100% as footer enters from bottom
        const raw = rect.height > 0 ? (vh - rect.top) / rect.height : 1;
        const progress = clamp01((raw - 0.1) / 0.9);
        const wordmark = el.querySelector<HTMLElement>('[data-parallax="footer-wordmark"]');
        if (wordmark) {
          const y = -40 * (1 - progress);
          const opacity = 0.65 + 0.35 * progress;
          wordmark.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
          wordmark.style.opacity = opacity.toFixed(3);
        }
        continue;
      }

      if (stageType === 'cover') {
        const layers = el.querySelectorAll<HTMLElement>('[data-parallax="cover-layer"]');
        const progress = clamp01((vh - rect.top) / (vh + rect.height));
        for (const layer of layers) {
          if (!isDesktop) {
            layer.style.transform = '';
            continue;
          }
          const fromPx = parseNumber(layer.dataset.pxFrom, 20);
          const toPx = parseNumber(layer.dataset.pxTo, -20);
          const y = fromPx + (toPx - fromPx) * progress;
          layer.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
        }
        continue;
      }

      if (el.dataset.parallax === 'drift') {
        const progress = clamp01((vh - rect.top) / (vh + rect.height));
        const fromPx = parseNumber(el.dataset.pxFrom, 16);
        const toPx = parseNumber(el.dataset.pxTo, -12);
        const y = fromPx + (toPx - fromPx) * progress;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      }
    }
  };

  const scheduleUpdate = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(update);
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (entry.isIntersecting) {
          activeTargets.add(target);
        } else {
          activeTargets.delete(target);
        }
      }
      if (activeTargets.size > 0) {
        scheduleUpdate();
      }
    },
    { rootMargin: '120px 0px 120px 0px', threshold: 0 },
  );

  for (const el of [...stages, ...standalones]) {
    observer.observe(el);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  scheduleUpdate();

  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', scheduleUpdate);
    window.removeEventListener('resize', scheduleUpdate);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }
    const allParallaxNodes = document.querySelectorAll<HTMLElement>('[data-parallax]');
    for (const node of allParallaxNodes) {
      node.style.transform = '';
      node.style.opacity = '';
    }
  };
}
