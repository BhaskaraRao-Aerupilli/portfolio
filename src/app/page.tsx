import Navbar from "@/components/public/Navbar";
import HeroSection from "@/components/public/HeroSection";
import ProjectsGrid from "@/components/public/ProjectsGrid";
import AboutSection from "@/components/public/AboutSection";
import SkillsRadar from "@/components/public/SkillsRadar";
import ExperienceTimeline from "@/components/public/ExperienceTimeline";
import CertificatesSection from "@/components/public/CertificatesSection";
import ContactSection from "@/components/public/ContactSection";
import Footer from "@/components/public/Footer";
import { getPublicPortfolioData } from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const { hero, projects, certificates, skills, experience, settings } =
    await getPublicPortfolioData();

  const siteUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const initials = settings.authorName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.authorName,
    alternateName: initials,
    jobTitle: settings.authorTitle,
    description: settings.siteDescription,
    email: `mailto:${settings.email}`,
    url: settings.canonicalUrl || siteUrl,
    sameAs: [settings.githubUrl, settings.linkedinUrl].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.location,
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "St. Martin's Engineering College",
    },
    knowsAbout: skills.slice(0, 10).map((skill) => skill.name),
  };

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar authorName={settings.authorName} resumeUrl={settings.resumeUrl} />
      <main className="flex-1">
        <HeroSection
          data={hero}
          settings={settings}
          stats={{
            projects: projects.length,
            certifications: certificates.length,
            experience: experience.length,
            cgpa: 8.4,
          }}
          skills={skills.map((skill) => skill.name)}
        />
        <ProjectsGrid projects={projects} />
        <AboutSection settings={settings} />
        <SkillsRadar skills={skills} />
        <ExperienceTimeline experience={experience} settings={settings} />
        <CertificatesSection certificates={certificates} />
        <ContactSection settings={settings} />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
