import { type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type CardVariant = 'default' | 'bordered' | 'elevated';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-white shadow-sm',
  bordered: 'border border-gray-200 bg-white shadow-none',
  elevated: 'bg-white shadow-lg',
};

const paddingClasses: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
};

export function Card({
  children,
  className,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl transition-shadow',
        variantClasses[variant],
        paddingClasses[padding],
        hoverable && 'hover:shadow-xl',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
