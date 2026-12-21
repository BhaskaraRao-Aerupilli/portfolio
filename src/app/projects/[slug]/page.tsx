import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import ProjectDetailView from '@/components/public/ProjectDetailView';
import { authOptions } from '@/lib/auth';
import { getProjectBySlug, getSiteSettings } from '@/lib/data';

export const revalidate = 60;

interface ProjectPageProps {
  params: { slug: string };
  searchParams: { preview?: string };
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const [project, settings] = await Promise.all([
    getProjectBySlug(params.slug, true),
    getSiteSettings(),
  ]);

  if (!project || project.status === 'DRAFT') {
    return {
      title: `Project — ${settings.authorName}`,
    };
  }

  return {
    title: `${project.title} — ${settings.authorName}`,
    description: project.description,
    openGraph: {
      title: `${project.title} — ${settings.authorName}`,
      description: project.description,
      images: project.coverMediaUrl ? [{ url: project.coverMediaUrl }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
  searchParams,
}: ProjectPageProps) {
  let isAdminPreview = false;
  if (
    searchParams?.preview === '1' &&
    (process.env.NODE_ENV !== 'production' || process.env.ENABLE_ADMIN === 'true')
  ) {
    try {
      const session = await getServerSession(authOptions);
      isAdminPreview = Boolean(session);
    } catch {
      isAdminPreview = false;
    }
  }

  const [project, settings] = await Promise.all([
    getProjectBySlug(params.slug, isAdminPreview),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar authorName={settings.authorName} resumeUrl={settings.resumeUrl} />
      <main className="flex-1">
        <ProjectDetailView
          project={project}
          isPreview={isAdminPreview && project.status === 'DRAFT'}
        />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
