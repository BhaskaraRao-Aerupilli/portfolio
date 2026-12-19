import { prisma } from "@/lib/prisma";
import {
  FALLBACK_CERTIFICATES,
  FALLBACK_EXPERIENCE,
  FALLBACK_HERO,
  FALLBACK_PROJECTS,
  FALLBACK_SETTINGS,
  FALLBACK_SKILLS,
} from "@/lib/fallback-data";
import type {
  CertificateItem,
  ExperienceItem,
  HeroSectionData,
  ProjectItem,
  SiteSettingsData,
  SkillItem,
} from "@/types";

export const DEFAULT_HERO: HeroSectionData = FALLBACK_HERO;
export const DEFAULT_SETTINGS: SiteSettingsData = FALLBACK_SETTINGS;

export async function getPublicPortfolioData() {
  try {
    const [hero, projects, certificates, skills, experience, settings] =
      await Promise.all([
        prisma.heroSection.findFirst(),
        prisma.project.findMany({
          where: { status: "PUBLISHED" },
          orderBy: [{ isFeatured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
        }),
        prisma.certificate.findMany({
          where: { status: "PUBLISHED" },
          orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        }),
        prisma.skill.findMany({
          where: { status: "PUBLISHED" },
          orderBy: [{ order: "asc" }, { proficiency: "desc" }],
        }),
        prisma.experience.findMany({
          where: { status: "PUBLISHED" },
          orderBy: [{ order: "asc" }, { createdAt: "desc" }],
        }),
        prisma.siteSettings.findFirst(),
      ]);

    return {
      hero: (hero ?? DEFAULT_HERO) as HeroSectionData,
      projects: (projects.length > 0 ? projects : FALLBACK_PROJECTS) as unknown as ProjectItem[],
      certificates: (certificates.length > 0 ? certificates : FALLBACK_CERTIFICATES) as unknown as CertificateItem[],
      skills: (skills.length > 0 ? skills : FALLBACK_SKILLS) as unknown as SkillItem[],
      experience: (experience.length > 0 ? experience : FALLBACK_EXPERIENCE) as unknown as ExperienceItem[],
      settings: (settings ?? DEFAULT_SETTINGS) as SiteSettingsData,
    };
  } catch {
    return {
      hero: FALLBACK_HERO,
      projects: FALLBACK_PROJECTS,
      certificates: FALLBACK_CERTIFICATES,
      skills: FALLBACK_SKILLS,
      experience: FALLBACK_EXPERIENCE,
      settings: FALLBACK_SETTINGS,
    };
  }
}

export async function getProjectBySlug(slug: string, includeDrafts = false) {
  try {
    const project = await prisma.project.findFirst({
      where: includeDrafts
        ? { slug }
        : { slug, status: "PUBLISHED" },
    });
    if (project) return project as unknown as ProjectItem;
  } catch {
    // Fallback below when database is unavailable in serverless read-only environments
  }
  return (
    FALLBACK_PROJECTS.find(
      (p) => p.slug === slug && (includeDrafts || p.status === "PUBLISHED")
    ) ?? null
  );
}

export async function getPublishedProjectSlugs() {
  try {
    const projects = await prisma.project.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    });
    if (projects.length > 0) return projects;
  } catch {
    // Fallback below
  }
  return FALLBACK_PROJECTS.filter((p) => p.status === "PUBLISHED").map((p) => ({
    slug: p.slug,
    updatedAt: p.updatedAt,
  }));
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
  try {
    const settings = await prisma.siteSettings.findFirst();
    if (settings) return settings as SiteSettingsData;
  } catch {
    // Fallback below
  }
  return DEFAULT_SETTINGS;
}
