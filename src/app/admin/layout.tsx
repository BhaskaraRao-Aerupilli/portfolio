import React from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import AdminSidebar from '@/components/admin/AdminSidebar';
import SessionProviderWrapper from '@/components/admin/SessionProviderWrapper';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <SessionProviderWrapper>
      <div className="min-h-screen bg-[#08080c] text-[#f5f5f7] flex">
        {session && <AdminSidebar />}
        <main className="flex-1 min-w-0 p-6 md:p-10 min-h-screen overflow-y-auto">
          {children}
        </main>
      </div>
    </SessionProviderWrapper>
  );
}
