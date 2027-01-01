import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { Magnetic } from '@/components/motion/Magnetic';
import { Button } from '@/components/ui/button';
import { TechText } from '@/components/ui/tech-text';
import { PROFILE } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useCopy } from '@/i18n/LanguageContext';
import { scrollToTarget } from '@/lib/scroll';
import { heroParallaxVars } from '@/lib/utils';

function cameraPlaneVars(camX: number, camY: number, camScale = 1.045): CSSProperties {
  return {
    '--cam-x': `${camX}px`,
    '--cam-y': `${camY}px`,
    '--cam-scale': String(camScale),
  } as CSSProperties;
}

export function HeroSection() {
  const copy = useCopy();
  const reducedMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const startCameraLoop = useCallback(() => {
    if (rafRef.current !== null || reducedMotion) return;

    const tick = () => {
      const el = stageRef.current;
      if (!el) {
        rafRef.current = null;
        return;
      }

      const c = currentRef.current;
      const t = targetRef.current;
      const ease = 0.085;

      c.x += (t.x - c.x) * ease;
      c.y += (t.y - c.y) * ease;

      el.style.setProperty('--hero-mx', c.x.toFixed(4));
      el.style.setProperty('--hero-my', c.y.toFixed(4));

      if (Math.abs(t.x - c.x) < 0.002 && Math.abs(t.y - c.y) < 0.002) {
        c.x = t.x;
        c.y = t.y;
        el.style.setProperty('--hero-mx', c.x.toFixed(4));
        el.style.setProperty('--hero-my', c.y.toFixed(4));
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleStagePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse' || window.innerWidth < 1024) return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    targetRef.current.x = Math.max(-1, Math.min(1, nx));
    targetRef.current.y = Math.max(-1, Math.min(1, ny));
    startCameraLoop();
  };

  const handleStagePointerLeave = () => {
    targetRef.current.x = 0;
    targetRef.current.y = 0;
    startCameraLoop();
  };

  return (
    <section
      className="parallax-stage-hero relative z-10 w-full overflow-clip bg-bg-canvas"
      data-parallax-stage="hero"
    >
      {/* 5-Plane Light Mode Swiss Architectural Parallax Stage (Scroll + 3D Mouse Gimbal):
          Plane 1 (z-0):  Luminous overcast morning sky plate       — scroll +320px (slowest), mouse +4px
          Plane 2 (z-10): Minimalist concrete museum architecture   — scroll +165px (mid-far), mouse -8px
          Plane 3 (z-20): Giant Electric Cobalt Farrel Danendra     — scroll +440px (sinks behind Farrel & parapet), mouse -13px
          Plane 4 (z-25): Farrel's real transparent portrait        — scroll +48px (tucked behind parapet wall), mouse -16px
          Plane 5 (z-30): Clean poured-concrete parapet & terrace   — scroll 0px (1.0x anchor), mouse -20px
      */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        className="relative h-[70svh] min-h-[440px] w-full overflow-clip bg-bg-canvas sm:h-[78svh] lg:h-[calc(100svh+4.5rem)] lg:min-h-[740px]"
      >
        {/* Layer 1: Pure High-Key Morning Sky Plate */}
        <div
          aria-hidden="true"
          className="parallax-hero-layer pointer-events-none absolute inset-0 z-0"
          data-parallax="hero-layer"
          data-px-end-lg="320"
          data-px-end-sm="130"
          style={heroParallaxVars(320, 130)}
        >
          <img
            src="/images/hero/arch-sky.jpg"
            alt=""
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="async"
            style={cameraPlaneVars(4, 2, 1.045)}
            className="hero-camera-plane h-full w-full object-cover object-center select-none"
          />
        </div>

        {/* Layer 2: Midground Concrete Museum Architecture Cutout */}
        <div
          aria-hidden="true"
          className="parallax-hero-layer pointer-events-none absolute inset-0 z-10"
          data-parallax="hero-layer"
          data-px-end-lg="165"
          data-px-end-sm="68"
          style={heroParallaxVars(165, 68)}
        >
          <img
            src="/images/hero/arch-mid.png"
            alt=""
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="async"
            style={cameraPlaneVars(-8, -3, 1.045)}
            className="hero-camera-plane h-full w-full object-cover object-center select-none"
          />
        </div>

        {/* Plane 3: Giant Interactive Electric Cobalt Wordmark sandwiched behind Farrel's portrait & parapet */}
        <div
          className="parallax-hero-layer absolute inset-x-0 top-[21%] z-20 px-3 sm:top-[26%] sm:px-6 lg:top-[29%] lg:px-10 xl:px-14"
          data-parallax="hero-layer"
          data-px-end-lg="440"
          data-px-end-sm="180"
          style={heroParallaxVars(440, 180)}
        >
          <div style={cameraPlaneVars(-13, -5, 1)} className="hero-camera-plane w-full">
            <h1 className="relative h-20 w-full text-accent sm:h-28 md:h-36 lg:h-48 xl:h-56">
              <span className="sr-only">{PROFILE.displayName}</span>
              <TechText
                text={PROFILE.displayName}
                fontFamily='"Special Gothic Expanded One", system-ui, sans-serif'
                fontWeight={400}
                fontSize={260}
                letterSpacing={-0.03}
                color="var(--color-accent)"
                accentColor="var(--color-text-primary)"
                reveal="letter"
                dashLength={4}
                dashGap={2}
                strokeWidth={1.6}
                specks={5}
                intro="none"
                guides={false}
                clickKick
                draggable
                sweep={false}
                fitWidthRatio={0.97}
                ariaHidden
              />
            </h1>
          </div>
        </div>

        {/* Plane 4: Farrel's Real Transparent Portrait standing cleanly behind the museum parapet wall */}
        {(PROFILE.heroPortraitUrl ?? PROFILE.portraitUrl) ? (
          <div
            className="parallax-hero-layer pointer-events-none absolute inset-x-0 bottom-[19%] z-25 flex h-[50%] justify-center sm:bottom-[19%] sm:h-[49%] lg:bottom-[19%] lg:h-[47%]"
            data-parallax="hero-layer"
            data-px-end-lg="48"
            data-px-end-sm="20"
            style={heroParallaxVars(48, 20)}
          >
            <img
              src={PROFILE.heroPortraitUrl ?? PROFILE.portraitUrl}
              alt={PROFILE.displayName}
              width={800}
              height={1000}
              fetchPriority="high"
              decoding="async"
              style={cameraPlaneVars(-16, -5, 1)}
              className="hero-camera-plane hero-portrait-depth h-full w-auto max-w-none object-contain object-bottom select-none"
            />
          </div>
        ) : null}

        {/* Plane 5: Clean Poured-Concrete Parapet Wall & Terrace Floor (1.0x anchor, frames portrait waist cleanly) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30"
        >
          <img
            src="/images/hero/arch-terrace.png"
            alt=""
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="async"
            style={cameraPlaneVars(-20, -7, 1.045)}
            className="hero-camera-plane h-full w-full object-cover object-center select-none"
          />
        </div>

        {/* Soft luminous veil behind desktop right editorial intro so Light Mode ink stays >12:1 crisp */}
        <div
          aria-hidden="true"
          className="hero-flank-veil pointer-events-none absolute inset-x-0 bottom-0 z-32 hidden h-72 lg:block"
        />

        {/* Monotonic Mist Dissolve melting the cool concrete terrace seamlessly into unified #F8FAFC */}
        <div
          aria-hidden="true"
          className="hero-mist-dissolve pointer-events-none absolute inset-x-0 -bottom-px z-35 h-20 sm:h-24 lg:h-32"
        />
      </div>

      {/* 100% Native Light Mode Editorial Band:
          - Mobile/Tablet (< lg): Flows directly out of the pale concrete mist into #about
          - Desktop (lg+): Anchored over the far-left & far-right concrete terrace flanks, leaving the central monolith 100% unobstructed
      */}
      <div className="relative z-40 w-full bg-bg-canvas px-4 pt-4 pb-6 sm:px-6 sm:pt-6 sm:pb-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-20 lg:bg-transparent lg:px-10 lg:py-0 xl:px-14">
        <div className="grid w-full grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Far Left (cols 1–4): Frosted Light Mode Javara Case Study link */}
          <div className="flex flex-col lg:pointer-events-auto lg:col-span-4">
            <Link
              to="/work/javara-events"
              className="group inline-flex w-full max-w-xs flex-col gap-1 rounded-2xl border border-border-hairline bg-bg-surface/90 p-4 shadow-xs backdrop-blur-md transition-[border-color,box-shadow,transform,background-color] duration-300 ease-[var(--ease-editorial)] hover:-translate-y-0.5 hover:border-accent/40 hover:bg-bg-surface hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-accent">{copy.hero.latestKicker}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
              <p className="text-sm font-bold tracking-[-0.015em] text-text-primary">
                {copy.hero.latestTitle}
              </p>
              <p className="text-xs text-text-muted">{copy.hero.latestMeta}</p>
            </Link>
          </div>

          {/* Far Right (cols 8–12): Crisp Light Mode editorial intro + primary CTAs (center cols 5–7 remain 100% open for monolith) */}
          <div className="flex flex-col items-start gap-4 lg:pointer-events-auto lg:col-span-5 lg:col-start-8 lg:items-end lg:text-right">
            <p className="max-w-lg text-base leading-[1.45] font-medium tracking-[-0.015em] text-text-primary sm:text-lg">
              {copy.hero.intro}
            </p>

            <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto lg:justify-end">
              <Magnetic className="w-full sm:w-auto">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => scrollToTarget('#work')}
                  className="w-full sm:w-auto"
                >
                  <span>{copy.hero.ctaWork}</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </Magnetic>

              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full bg-bg-surface/95 text-text-primary backdrop-blur-sm hover:bg-bg-surface sm:w-auto"
              >
                <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.ctaCv}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
