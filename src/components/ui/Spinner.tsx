import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
}

const sizeClasses = {
  xs: 'size-3 border-2',
  sm: 'size-4 border-2',
  md: 'size-6 border-[3px]',
  lg: 'size-8 border-4',
};

export function Spinner({ size = 'md', label, className, ...rest }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label ?? 'Loading'}
      className={cn(
        'inline-block animate-spin rounded-full border-current border-t-transparent text-brand',
        sizeClasses[size],
        className,
      )}
      {...rest}
    />
  );
}
