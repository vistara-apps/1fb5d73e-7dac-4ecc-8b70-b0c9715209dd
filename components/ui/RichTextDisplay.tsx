'use client';

import { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export interface RichTextDisplayProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'protocol' | 'forbiddenList';
  content: string;
}

export function RichTextDisplay({ 
  className, 
  variant = 'protocol', 
  content, 
  ...props 
}: RichTextDisplayProps) {
  const lines = content.split('\n').filter(line => line.trim());

  return (
    <div
      className={cn(
        'space-y-3',
        className
      )}
      {...props}
    >
      {lines.map((line, index) => (
        <div
          key={index}
          className={cn(
            'text-base leading-7',
            {
              'protocol-step': variant === 'protocol',
              'forbidden-item': variant === 'forbiddenList',
            }
          )}
        >
          {line}
        </div>
      ))}
    </div>
  );
}
