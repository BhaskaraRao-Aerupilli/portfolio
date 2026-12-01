import { prisma } from "@/lib/prisma";
import Navbar from "@/components/public/Navbar";
import HeroSection from "@/components/public/HeroSection";
import ProjectsGrid from "@/components/public/ProjectsGrid";
import CertificatesSection from "@/components/public/CertificatesSection";
import SkillsRadar from "@/components/public/SkillsRadar";
import ExperienceTimeline from "@/components/public/ExperienceTimeline";
import ContactSection from "@/components/public/ContactSection";
import Footer from "@/components/public/Footer";
import BackgroundVideoSlideshow from "@/components/public/BackgroundVideoSlideshow";
import { ProjectItem, CertificateItem, SkillItem, ExperienceItem, TestimonialItem, HeroSectionData, SiteSettingsData } from "@/types";

export const revalidate = 0;

export default async function HomePage() {
  const [hero, projects, certificates, skills, experience, testimonials, settings] = await Promise.all([
    prisma.heroSection.findFirst() as Promise<HeroSectionData | null>,
    prisma.project.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }) as unknown as Promise<ProjectItem[]>,
    prisma.certificate.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }) as unknown as Promise<CertificateItem[]>,
    prisma.skill.findMany({ orderBy: [{ order: "asc" }, { proficiency: "desc" }] }) as unknown as Promise<SkillItem[]>,
    prisma.experience.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }) as unknown as Promise<ExperienceItem[]>,
    prisma.testimonial.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }) as unknown as Promise<TestimonialItem[]>,
    prisma.siteSettings.findFirst() as Promise<SiteSettingsData | null>,
  ]);

  const defaultHero: HeroSectionData = hero || {
    id: "default-hero",
    badge: "Google Cloud Certified Professional Data Engineer",
    headline: "Architecting Scalable Data Solutions & Machine Learning Pipelines.",
    subtext: "B.Tech Information Technology student at St. Martin's Engineering College specializing in SQL, Python, exploratory data analysis, machine learning recommendation engines, and cloud data architecture.",
    bgVideoUrl: "",
    posterUrl: "",
    primaryCtaText: "Explore Projects",
    primaryCtaLink: "#projects",
    secondaryCtaText: "Get in Touch",
    secondaryCtaLink: "#contact",
  };

  const defaultSettings: SiteSettingsData = settings || {
    id: "default-settings",
    siteTitle: "Aerupilli Bhaskara Rao — Information Technology & Data Engineer",
    siteDescription: "Portfolio of Aerupilli Bhaskara Rao. Google Cloud Certified Professional Data Engineer with expertise in Python, SQL, Machine Learning, and Data Analytics.",
    authorName: "Aerupilli Bhaskara Rao",
    authorTitle: "IT Engineer | Google Cloud Certified Professional Data Engineer",
    email: "bhaskararao1012005@gmail.com",
    phone: "+91-9949668490",
    location: "Hyderabad, Telangana, India",
    githubUrl: "https://github.com/BhaskaraRao-Aerupilli",
    linkedinUrl: "https://linkedin.com/in/a-bhaskararao",
    twitterUrl: "https://github.com/BhaskaraRao-Aerupilli",
    enableCustomCursor: false,
  };

  return (
    <main className="relative min-h-screen text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white transition-colors duration-300">
      <BackgroundVideoSlideshow />
      <div className="relative z-10">
        <Navbar authorName={defaultSettings.authorName} />
        <HeroSection
          data={defaultHero}
          authorName={defaultSettings.authorName}
          authorTitle={defaultSettings.authorTitle}
        />
      <ProjectsGrid projects={projects} />
      <CertificatesSection certificates={certificates} />
      <SkillsRadar skills={skills} />
      <ExperienceTimeline experience={experience} />
      <ContactSection settings={defaultSettings} />
      <Footer settings={defaultSettings} />
      </div>
    </main>
  );
}
