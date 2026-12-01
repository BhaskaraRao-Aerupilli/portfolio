import { prisma } from "@/lib/prisma";
import type {
  CertificateItem,
  ExperienceItem,
  HeroSectionData,
  ProjectItem,
  SiteSettingsData,
  SkillItem,
} from "@/types";

export const DEFAULT_HERO: HeroSectionData = {
  id: "default-hero",
  badge: "Google Cloud Certified Professional Data Engineer",
  headline: "Architecting Scalable Data Solutions & Intelligent Systems.",
  subtext:
    "B.Tech Information Technology student at St. Martin's Engineering College specializing in SQL, Python, Machine Learning, and full-stack cloud systems.",
  bgVideoUrl: "/videos/bg_video_hero.mp4",
  posterUrl: "",
  primaryCtaText: "View Selected Work",
  primaryCtaLink: "#projects",
  secondaryCtaText: "Get in Touch",
  secondaryCtaLink: "#contact",
  scrubVideoUrl: "",
};

export const DEFAULT_SETTINGS: SiteSettingsData = {
  id: "default-settings",
  siteTitle: "Aerupilli Bhaskara Rao — Information Technology & Data Engineer",
  siteDescription:
    "Portfolio of Aerupilli Bhaskara Rao. Google Cloud Certified Professional Data Engineer specializing in SQL, Python, Machine Learning, and full-stack systems.",
  authorName: "Aerupilli Bhaskara Rao",
  authorTitle: "IT Engineer | Google Cloud Certified Professional Data Engineer",
  email: "bhaskararao1012005@gmail.com",
  phone: "+91-9949668490",
  location: "Hyderabad, Telangana, India",
  githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
  linkedinUrl: "https://linkedin.com/in/a-bhaskararao",
  twitterUrl: "",
  resumeUrl: "/resume.pdf",
  ogImageUrl: "",
  aboutHeadline: "Engineering reliable data pipelines and full-stack AI systems.",
  aboutBio:
    "I am a B.Tech Information Technology student at St. Martin's Engineering College (CGPA: 8.4) and a Google Cloud Certified Professional Data Engineer. My work bridges scalable data engineering, applied machine learning, and clean full-stack web architecture.",
  aboutHighlights: JSON.stringify([
    "Google Cloud Certified Professional Data Engineer",
    "200+ algorithmic problems solved on LeetCode",
    "ICCIASH 2024 research presenter on AI in Education",
    "QUANTANOVA V1 2025 national hackathon finalist",
  ]),
  seoKeywords:
    "Aerupilli Bhaskara Rao, Data Engineer, Google Cloud Certified, Python, SQL, Machine Learning, Next.js",
  canonicalUrl: "",
  robotsIndex: true,
  enableCustomCursor: false,
};

export async function getPublicPortfolioData() {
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
    projects: projects as unknown as ProjectItem[],
    certificates: certificates as unknown as CertificateItem[],
    skills: skills as unknown as SkillItem[],
    experience: experience as unknown as ExperienceItem[],
    settings: (settings ?? DEFAULT_SETTINGS) as SiteSettingsData,
  };
}

export async function getProjectBySlug(slug: string, includeDrafts = false) {
  const project = await prisma.project.findFirst({
    where: includeDrafts
      ? { slug }
      : { slug, status: "PUBLISHED" },
  });
  return project as unknown as ProjectItem | null;
}

export async function getPublishedProjectSlugs() {
  const projects = await prisma.project.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true, updatedAt: true },
  });
  return projects;
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
  const settings = await prisma.siteSettings.findFirst();
  return (settings ?? DEFAULT_SETTINGS) as SiteSettingsData;
}
