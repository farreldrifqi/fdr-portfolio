import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

const SPRING_CONFIG = { stiffness: 260, damping: 20, mass: 0.45 };

export function Magnetic({ children, className, strength = 0.24 }: MagneticProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const xRaw = useMotionValue(0);
  const yRaw = useMotionValue(0);
  const x = useSpring(xRaw, SPRING_CONFIG);
  const y = useSpring(yRaw, SPRING_CONFIG);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (
      reducedMotion ||
      !ref.current ||
      (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches)
    ) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

    xRaw.set(Math.max(-10, Math.min(10, offsetX)));
    yRaw.set(Math.max(-10, Math.min(10, offsetY)));
  };

  const handleMouseLeave = () => {
    xRaw.set(0);
    yRaw.set(0);
  };

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
