import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'outline';
  className?: string;
}

export default function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  const variants = {
    default: 'bg-surface-secondary text-ink-secondary border border-hairline',
    accent: 'bg-accent-soft text-accent border border-accent/20',
    outline: 'bg-transparent text-ink-muted border border-hairline',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono tracking-tight',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
