import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export type CardElevation = 'flat' | 'soft' | 'elevated';

const elevationClasses: Record<CardElevation, string> = {
  flat: 'bg-sand',
  soft: 'bg-white shadow-soft',
  elevated: 'bg-white shadow-elevated',
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: CardElevation;
  as?: 'div' | 'article' | 'section';
}

export function Card({
  elevation = 'soft',
  as: Tag = 'div',
  className,
  ...rest
}: CardProps) {
  return (
    <Tag
      className={cn('rounded-2xl overflow-hidden', elevationClasses[elevation], className)}
      {...rest}
    />
  );
}

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6 pb-3', className)} {...rest} />;
}

export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-6', className)} {...rest} />;
}

export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex items-center justify-between gap-3 border-t border-cedar/10 p-6', className)}
      {...rest}
    />
  );
}
