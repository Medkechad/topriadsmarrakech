import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  rounded?: 'none' | 'md' | 'full';
}

export function Skeleton({ rounded = 'md', className, ...rest }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-pulse bg-cedar/10',
        rounded === 'full' && 'rounded-full',
        rounded === 'md' && 'rounded-md',
        className,
      )}
      {...rest}
    />
  );
}
