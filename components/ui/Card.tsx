'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'interactive';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-surface rounded-lg border border-gray-100 shadow-card',
          {
            'card-interactive cursor-pointer': variant === 'interactive',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = 'Card';

export { Card };
