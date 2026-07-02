import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { ExperienceTimeline } from "@/components/sections/Experience";
import { EducationSection } from "@/components/sections/Education";
import { CertificatesSection } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { HomeProjects } from "@/components/sections/HomeProjects";
import { getSiteSettings } from "@/services/settings";
import { getSkills } from "@/services/skills";
import { getExperience } from "@/services/experience";
import { getEducation } from "@/services/education";
import { getCertificates } from "@/services/certificates";

export default async function HomePage() {
  const [settings, skills, experience, education, certificates] =
    await Promise.all([
      getSiteSettings(),
      getSkills(),
      getExperience(),
      getEducation(),
      getCertificates(),
    ]);

  return (
    <>
      <Hero settings={settings.hero} siteName={settings.siteName} />
      <About settings={settings.about} />
      <Skills skills={skills} />
      <HomeProjects />
      <ExperienceTimeline experience={experience} />
      <EducationSection education={education} />
      <CertificatesSection certificates={certificates} />
      <Contact />
    </>
  );
}
