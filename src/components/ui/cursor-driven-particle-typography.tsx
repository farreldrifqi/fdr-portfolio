import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface CursorDrivenParticleTypographyProps {
  /** Additional CSS classes */
  className?: string;
  /** The text to render */
  text: string;
  /** Maximum font size in pixels */
  fontSize?: number;
  /** Font weight */
  fontWeight?: string | number;
  /** Font family */
  fontFamily?: string;
  /** Letter spacing in em (e.g. -0.04 for tight editorial display tracking) */
  letterSpacing?: number;
  /** Size of each particle in CSS px */
  particleSize?: number;
  /** Density of particles (lower number = more particles, minimum 2) */
  particleDensity?: number;
  /** How strongly the cursor pushes particles away */
  dispersionStrength?: number;
  /** Speed at which particles return to origin */
  returnSpeed?: number;
  /** Interaction radius in CSS px */
  interactionRadius?: number;
  /** Custom color for particles. Overrides inherited CSS text color if set. */
  color?: string;
}

class Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  dispersion: number;
  returnSpd: number;

  constructor(
    x: number,
    y: number,
    size: number,
    color: string,
    dispersion: number,
    returnSpd: number,
    staticMode: boolean,
  ) {
    this.x = staticMode ? x : x + (Math.random() - 0.5) * 6;
    this.y = staticMode ? y : y + (Math.random() - 0.5) * 6;
    this.originX = x;
    this.originY = y;
    this.vx = 0;
    this.vy = 0;
    this.size = size;
    this.color = color;
    this.dispersion = dispersion;
    this.returnSpd = returnSpd;
  }

  update(mouseX: number, mouseY: number, radius: number) {
    const dx = mouseX - this.x;
    const dy = mouseY - this.y;
    const distance = Math.hypot(dx, dy);

    if (distance > 0.001 && distance < radius && mouseX !== -1000 && mouseY !== -1000) {
      const forceDirectionX = dx / distance;
      const forceDirectionY = dy / distance;
      const force = (radius - distance) / radius;

      this.vx -= forceDirectionX * force * this.dispersion;
      this.vy -= forceDirectionY * force * this.dispersion;
    }

    // Spring physics back to origin
    this.vx += (this.originX - this.x) * this.returnSpd;
    this.vy += (this.originY - this.y) * this.returnSpd;

    // Damping
    this.vx *= 0.84;
    this.vy *= 0.84;

    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function CursorDrivenParticleTypography({
  className,
  text,
  fontSize = 220,
  fontWeight = 800,
  fontFamily = '"Bricolage Grotesque Variable", system-ui, sans-serif',
  letterSpacing = 0,
  particleSize = 1.6,
  particleDensity = 3.5,
  dispersionStrength = 14,
  returnSpeed = 0.085,
  interactionRadius = 115,
  color,
}: CursorDrivenParticleTypographyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    let animationFrameId = 0;
    let isVisible = false;
    let particles: Particle[] = [];

    let mouseX = -1000;
    let mouseY = -1000;
    let containerWidth = 0;
    let containerHeight = 0;

    const drawStatic = () => {
      ctx.clearRect(0, 0, containerWidth, containerHeight);
      for (const particle of particles) {
        particle.draw(ctx);
      }
    };

    const init = () => {
      if (cancelled) return;
      containerWidth = container.clientWidth;
      containerHeight = container.clientHeight;
      if (containerWidth < 2 || containerHeight < 2) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(containerWidth * dpr);
      canvas.height = Math.round(containerHeight * dpr);
      canvas.style.width = `${containerWidth}px`;
      canvas.style.height = `${containerHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const computedStyle = window.getComputedStyle(container);
      const textColor = color || computedStyle.color;

      ctx.clearRect(0, 0, containerWidth, containerHeight);
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Apply tight editorial letter-spacing when supported by Canvas2D
      if ('letterSpacing' in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${letterSpacing}em`;
      }

      // Auto-fit font size cleanly across the container width without clipping
      const refSize = 100;
      ctx.font = `${fontWeight} ${refSize}px ${fontFamily}`;
      const measured = ctx.measureText(text).width || 1;
      const fitByWidth = (containerWidth * 0.96 * refSize) / measured;
      const fitByHeight = containerHeight * 0.84;
      const effectiveFontSize = Math.max(24, Math.min(fontSize, fitByWidth, fitByHeight));

      ctx.font = `${fontWeight} ${effectiveFontSize}px ${fontFamily}`;
      ctx.fillText(text, containerWidth / 2, containerHeight / 2 + effectiveFontSize * 0.04);

      const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height);
      particles = [];

      // Scale particle size & density smoothly for compact mobile screens
      const isCompact = containerWidth < 640;
      const effectiveDensity = isCompact ? Math.max(2.2, particleDensity * 0.72) : particleDensity;
      const effectiveSize = isCompact ? Math.max(1, particleSize * 0.72) : particleSize;
      const step = Math.max(1, Math.round(effectiveDensity * dpr));
      const reduced = motionQuery.matches;

      for (let y = 0; y < textCoordinates.height; y += step) {
        for (let x = 0; x < textCoordinates.width; x += step) {
          const index = (y * textCoordinates.width + x) * 4;
          const alpha = textCoordinates.data[index + 3] || 0;

          if (alpha > 120) {
            particles.push(
              new Particle(
                x / dpr,
                y / dpr,
                effectiveSize,
                textColor,
                dispersionStrength,
                returnSpeed,
                reduced,
              ),
            );
          }
        }
      }

      drawStatic();
    };

    const stopLoop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const animate = () => {
      if (cancelled || !isVisible || motionQuery.matches) {
        animationFrameId = 0;
        return;
      }

      ctx.clearRect(0, 0, containerWidth, containerHeight);
      for (const particle of particles) {
        particle.update(mouseX, mouseY, interactionRadius);
        particle.draw(ctx);
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (motionQuery.matches) {
        drawStatic();
        return;
      }
      if (!animationFrameId && isVisible && !cancelled) {
        animationFrameId = window.requestAnimationFrame(animate);
      }
    };

    const updateMouseFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = clientX - rect.left;
      mouseY = clientY - rect.top;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      updateMouseFromClient(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handleMotionChange = () => {
      stopLoop();
      init();
      startLoop();
    };

    const resizeObserver = new ResizeObserver(() => {
      init();
    });
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '80px 0px' },
    );
    io.observe(container);

    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave);
    motionQuery.addEventListener('change', handleMotionChange);

    void document.fonts.ready.then(() => {
      if (!cancelled) {
        init();
        startLoop();
      }
    });

    return () => {
      cancelled = true;
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [
    text,
    fontSize,
    fontWeight,
    fontFamily,
    letterSpacing,
    particleSize,
    particleDensity,
    dispersionStrength,
    returnSpeed,
    interactionRadius,
    color,
  ]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={text}
      className={cn(
        'relative flex h-full w-full items-center justify-center touch-pan-y select-none',
        className,
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
