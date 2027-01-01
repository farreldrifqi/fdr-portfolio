import { Mail, UserRound } from 'lucide-react';
import { useCallback, useEffect, useRef, type PointerEvent } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

export interface ProfileCardProps {
  name: string;
  title: string;
  handle: string;
  status: string;
  contactText: string;
  avatarUrl?: string;
  placeholderBadge?: string;
  placeholderCaption?: string;
  tiltStrength?: number;
  className?: string;
  onContactClick?: () => void;
}

/**
 * Framed holographic 3D Profile Card inspired by React Bits ProfileCard,
 * tailored to the Light Mode Electric Cobalt token system (`src/index.css`).
 * - Smooth rAF-damped 3D cursor tilt (`rotateX` / `rotateY`)
 * - Holographic Cobalt foil shining through a tiled geometric/code pattern
 * - Dynamic specular glare & ambient halo
 * - Glassmorphic footer HUD with live status & Contact CTA
 * - Seamlessly switches from editorial monogram crest to `avatarUrl` drop-in photo
 */
export function ProfileCard({
  name,
  title,
  handle,
  status,
  contactText,
  avatarUrl,
  placeholderBadge,
  placeholderCaption,
  tiltStrength = 12,
  className,
  onContactClick,
}: ProfileCardProps) {
  const reducedMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef({ x: 50, y: 50, rx: 0, ry: 0, active: 0 });
  const currentRef = useRef({ x: 50, y: 50, rx: 0, ry: 0, active: 0 });
  const rafRef = useRef<number | null>(null);

  const applyVars = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const c = currentRef.current;
    const fromCenter = Math.min(
      1,
      Math.hypot((c.x - 50) / 50, (c.y - 50) / 50),
    );
    const bgX = 35 + c.x * 0.3;
    const bgY = 35 + c.y * 0.3;

    el.style.setProperty('--pc-x', `${c.x.toFixed(2)}%`);
    el.style.setProperty('--pc-y', `${c.y.toFixed(2)}%`);
    el.style.setProperty('--pc-bg-x', `${bgX.toFixed(2)}%`);
    el.style.setProperty('--pc-bg-y', `${bgY.toFixed(2)}%`);
    el.style.setProperty('--pc-from-center', fromCenter.toFixed(3));
    el.style.setProperty('--pc-rx', `${c.rx.toFixed(2)}deg`);
    el.style.setProperty('--pc-ry', `${c.ry.toFixed(2)}deg`);
    el.style.setProperty('--pc-opacity', c.active.toFixed(3));
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null || reducedMotion) return;

    const tick = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      const ease = 0.14;

      c.x += (t.x - c.x) * ease;
      c.y += (t.y - c.y) * ease;
      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.active += (t.active - c.active) * ease;

      applyVars();

      const settled =
        Math.abs(t.x - c.x) < 0.05 &&
        Math.abs(t.y - c.y) < 0.05 &&
        Math.abs(t.rx - c.rx) < 0.03 &&
        Math.abs(t.ry - c.ry) < 0.03 &&
        Math.abs(t.active - c.active) < 0.01;

      if (settled) {
        c.x = t.x;
        c.y = t.y;
        c.rx = t.rx;
        c.ry = t.ry;
        c.active = t.active;
        applyVars();
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [applyVars, reducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const canTilt = () =>
    !reducedMotion &&
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt() || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    targetRef.current = {
      x: px * 100,
      y: py * 100,
      rx: (0.5 - py) * 2 * tiltStrength,
      ry: (px - 0.5) * 2 * tiltStrength,
      active: 1,
    };
    startLoop();
  };

  const handlePointerLeave = () => {
    targetRef.current = { x: 50, y: 50, rx: 0, ry: 0, active: 0 };
    startLoop();
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('profile-card-wrap relative w-full max-w-[300px]', className)}
    >
      {/* Ambient cobalt halo behind the frame */}
      <div
        aria-hidden="true"
        className="profile-card-glow pointer-events-none absolute -inset-3 rounded-[34px]"
      />

      {/* Tilting framed shell (slightly taller editorial ratio 10:13 so glass HUD fits generously) */}
      <div className="profile-card-shell relative aspect-10/13 w-full overflow-hidden rounded-[28px] border border-bg-surface/15 p-2">
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] border border-bg-surface/10">
          {/* Holographic foil shining through tiled geometric/code pattern */}
          <div
            aria-hidden="true"
            className="profile-card-foil pointer-events-none absolute inset-0 z-10"
          />

          {/* Center Subject (absolute positioned so it never pushes bottom HUD out of bounds) */}
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="profile-card-portrait-mask pointer-events-none absolute inset-0 z-15 h-full w-full object-cover object-top"
            />
          ) : (
            <div className="pointer-events-none absolute inset-x-0 top-10 bottom-36 z-15 flex flex-col items-center justify-center px-5 text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-contrast-accent/40 bg-contrast-bg/75 shadow-lg backdrop-blur-xs">
                <UserRound className="h-9 w-9 text-contrast-accent" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full border border-dashed border-contrast-accent/30"
                />
              </div>
              {placeholderBadge ? (
                <span className="mt-3.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-contrast-accent uppercase">
                  {placeholderBadge}
                </span>
              ) : null}
              {placeholderCaption ? (
                <p className="mt-1 max-w-[175px] text-[11px] leading-snug text-border-hairline/80">
                  {placeholderCaption}
                </p>
              ) : null}
            </div>
          )}

          {/* Top subtle badge */}
          <div className="relative z-25 flex items-center justify-between px-4 pt-3.5">
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-contrast-accent uppercase">
              FDR · 2026
            </span>
            <span className="h-1.5 w-8 rounded-full bg-bg-surface/20" aria-hidden="true" />
          </div>

          {/* Bottom Scrim (z-20 sits above foil) + Identity + Frosted Glass Action Bar */}
          <div className="profile-card-scrim relative z-25 mt-auto px-3 pt-10 pb-3">
            <div className="mb-2.5 px-1">
              <p className="text-lg leading-tight font-bold tracking-[-0.02em] text-bg-canvas">
                {name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-contrast-accent">{title}</p>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-2xl border border-bg-surface/15 bg-bg-surface/10 px-3 py-2 backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate font-mono text-[11px] font-medium text-bg-canvas">
                  {handle}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-success-bg motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] text-border-hairline/90">
                    {status}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-bg-surface/20 bg-bg-surface/15 px-3.5 py-2 text-xs font-semibold text-bg-canvas transition-colors hover:border-contrast-accent hover:bg-accent"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{contactText}</span>
              </button>
            </div>
          </div>

          {/* Dynamic specular glare */}
          <div
            aria-hidden="true"
            className="profile-card-glare pointer-events-none absolute inset-0 z-30"
          />
        </div>
      </div>
    </div>
  );
}
