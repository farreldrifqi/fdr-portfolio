import { clsx, type ClassValue } from 'clsx';
import type { CSSProperties } from 'react';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function staggerDelay(index: number, stepMs = 70): CSSProperties {
  return { transitionDelay: `${index * stepMs}ms` };
}

export function parallaxVars(fromPx: number, toPx: number): CSSProperties {
  return {
    '--px-from': `${fromPx}px`,
    '--px-to': `${toPx}px`,
  } as CSSProperties;
}

export function heroParallaxVars(lgEndPx: number, smEndPx = 0): CSSProperties {
  return {
    '--px-end-lg': `${lgEndPx}px`,
    '--px-end-sm': `${smEndPx}px`,
  } as CSSProperties;
}
