import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'group/btn inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[var(--ease-editorial)] disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-accent text-bg-surface shadow-xs hover:bg-accent-hover hover:shadow-sm',
        secondary:
          'border border-border-hairline bg-bg-surface text-text-primary hover:border-border-input hover:bg-bg-subtle',
        ghost:
          'text-text-secondary hover:bg-bg-subtle hover:text-text-primary',
      },
      size: {
        default: 'px-5.5 py-2.5',
        sm: 'min-h-11 px-4 py-2 text-xs',
        lg: 'min-h-12 px-7 py-3 text-base',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {children}
    </Comp>
  );
}
