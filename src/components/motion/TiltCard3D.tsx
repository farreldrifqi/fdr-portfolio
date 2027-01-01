import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

const SPRING_CONFIG = { stiffness: 220, damping: 24, mass: 0.6 };

export function TiltCard3D({
  children,
  className,
  maxTilt = 6,
  glare = true,
}: TiltCard3DProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, SPRING_CONFIG);
  const rotateY = useSpring(rotateYRaw, SPRING_CONFIG);

  const isInteractive = () =>
    !reducedMotion &&
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isInteractive() || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateYRaw.set((px - 0.5) * 2 * maxTilt);
    rotateXRaw.set((0.5 - py) * 2 * maxTilt);

    if (glare) {
      containerRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      containerRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
    }
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={cn('group/tilt relative will-change-transform', className)}
      >
        {children}
        {glare ? (
          <div
            aria-hidden="true"
            className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          />
        ) : null}
      </motion.div>
    </div>
  );
}
