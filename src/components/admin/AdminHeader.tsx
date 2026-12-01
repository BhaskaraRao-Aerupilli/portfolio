'use client';

import React from 'react';
import { useSession } from 'next-auth/react';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  actionButton?: React.ReactNode;
}

export default function AdminHeader({ title, subtitle, actionButton }: AdminHeaderProps) {
  const { data: session } = useSession();

  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-hairline">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">{title}</h1>
        {subtitle && <p className="text-ink-muted text-xs md:text-sm mt-1">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {actionButton}

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs">
          <div className="w-5 h-5 rounded-md bg-accent text-white flex items-center justify-center text-[11px] font-semibold">
            {session?.user?.name?.[0] || 'A'}
          </div>
          <span className="text-ink-secondary font-medium">
            {session?.user?.name || 'Administrator'}
          </span>
        </div>
      </div>
    </header>
  );
}
