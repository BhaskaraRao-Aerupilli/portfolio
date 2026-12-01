import React from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import SessionProviderWrapper from '@/components/admin/SessionProviderWrapper';
import { getAdminSession } from '@/lib/auth-guard';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();

  return (
    <SessionProviderWrapper>
      <div className="min-h-screen bg-canvas text-ink flex flex-col md:flex-row">
        {session && <AdminSidebar />}
        <main className="flex-1 min-w-0 p-6 md:p-10 min-h-screen overflow-y-auto">
          {children}
        </main>
      </div>
    </SessionProviderWrapper>
  );
}
