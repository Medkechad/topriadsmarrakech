import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export type BadgeTone = 'neutral' | 'gold' | 'teal' | 'brand' | 'success' | 'warning';

const toneClasses: Record<BadgeTone, string> = {
  neutral: 'bg-sand text-cedar',
  gold: 'bg-gold/15 text-gold-dark',
  teal: 'bg-teal/15 text-teal-dark',
  brand: 'bg-brand/10 text-brand-dark',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-800',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = 'neutral', className, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        toneClasses[tone],
        className,
      )}
      {...rest}
    />
  );
}
