import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { startParallaxFallback } from '@/lib/parallaxFallback';
import { scrollToTarget, startSmoothScroll } from '@/lib/scroll';

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  // Initialize Lenis smooth scroll once
  useEffect(() => {
    return startSmoothScroll();
  }, []);

  // Scroll to top or hash on route navigation (uses setTimeout, not rAF)
  useEffect(() => {
    if (hash) {
      const targetId = hash;
      const timer = window.setTimeout(() => {
        scrollToTarget(targetId);
      }, 80);
      return () => window.clearTimeout(timer);
    }

    scrollToTarget(0, { immediate: true });
    return undefined;
  }, [pathname, hash]);

  // Progressive scroll-reveal observer for [data-reveal] elements
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const el of targets) {
        el.setAttribute('data-reveal', 'visible');
      }
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    for (const el of targets) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  // Fallback scroll parallax only for browsers without native CSS view-timeline support
  useEffect(() => {
    return startParallaxFallback();
  }, [pathname]);

  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  );
}
