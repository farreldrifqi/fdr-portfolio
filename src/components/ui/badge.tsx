import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-mono text-xs font-medium tracking-[0.06em] transition-colors',
  {
    variants: {
      variant: {
        default: 'border border-border-hairline bg-bg-subtle px-3 py-1 text-text-secondary',
        accent: 'border border-accent/25 bg-accent-soft px-3 py-1 text-accent',
        success: 'bg-success-bg px-3.5 py-1.5 text-success uppercase tracking-[0.08em]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
