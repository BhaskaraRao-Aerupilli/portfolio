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

export const revalidate = 0;

export default async function HomePage() {
  const { hero, projects, certificates, skills, experience, settings } =
    await getPublicPortfolioData();

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar authorName={settings.authorName} />
      <main className="flex-1">
        <HeroSection data={hero} settings={settings} />
        <ProjectsGrid projects={projects} />
        <AboutSection settings={settings} />
        <SkillsRadar skills={skills} />
        <ExperienceTimeline experience={experience} />
        <CertificatesSection certificates={certificates} />
        <ContactSection settings={settings} />
      </main>
      <Footer settings={settings} />
    </div>
  );
}
