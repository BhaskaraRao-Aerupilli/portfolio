import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 md:mb-14',
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl',
        className
      )}
    >
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent font-medium mb-3">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-base text-ink-secondary leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
