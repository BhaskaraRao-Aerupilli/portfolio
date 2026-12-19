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
        'mb-12 md:mb-16',
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl',
        className
      )}
    >
      <div className={cn('mb-4 flex', align === 'center' && 'justify-center')}>
        <span className="eyebrow-pill">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2" aria-hidden="true" />
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.6rem] font-semibold tracking-[-0.03em] text-ink leading-[1.12] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base md:text-[1.05rem] text-ink-secondary leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
