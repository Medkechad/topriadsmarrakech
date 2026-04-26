import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, leftAdornment, rightAdornment, className, id, ...rest },
  ref,
) {
  const inputId = id ?? rest.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-cedar">
          {label}
        </label>
      )}
      <div className="relative">
        {leftAdornment && (
          <span className="pointer-events-none absolute inset-y-0 start-3 flex items-center text-dust">
            {leftAdornment}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${inputId}-help` : undefined}
          className={cn(
            'w-full rounded-[var(--radius-input)] border border-cedar/15 bg-white px-3.5 py-2.5 text-sm text-cedar',
            'placeholder:text-dust focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20',
            leftAdornment && 'ps-10',
            rightAdornment && 'pe-10',
            error && 'border-danger focus:border-danger focus:ring-danger/20',
            className,
          )}
          {...rest}
        />
        {rightAdornment && (
          <span className="absolute inset-y-0 end-3 flex items-center text-dust">{rightAdornment}</span>
        )}
      </div>
      {(hint || error) && (
        <p
          id={inputId ? `${inputId}-help` : undefined}
          className={cn('text-xs', error ? 'text-danger' : 'text-dust')}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
});

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, className, id, rows = 4, ...rest },
  ref,
) {
  const inputId = id ?? rest.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-cedar">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        className={cn(
          'w-full rounded-[var(--radius-input)] border border-cedar/15 bg-white px-3.5 py-2.5 text-sm text-cedar',
          'placeholder:text-dust focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20',
          error && 'border-danger focus:border-danger focus:ring-danger/20',
          className,
        )}
        {...rest}
      />
      {(hint || error) && (
        <p className={cn('text-xs', error ? 'text-danger' : 'text-dust')}>{error ?? hint}</p>
      )}
    </div>
  );
});
