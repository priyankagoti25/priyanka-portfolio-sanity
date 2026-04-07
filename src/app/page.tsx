import { serverClient, aboutQuery, projectsQuery, skillGroupsQuery, experiencesQuery, projectId } from "@/lib/sanity";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";

export const revalidate = 60;

async function getData() {
  // Don't fetch if Sanity isn't configured yet — use component defaults
  if (projectId === "placeholder") {
    return { about: null, projects: [], skillGroups: [], experiences: [] };
  }
  try {
    const [about, projects, skillGroups, experiences] = await Promise.all([
      serverClient.fetch(aboutQuery),
      serverClient.fetch(projectsQuery),
      serverClient.fetch(skillGroupsQuery),
      serverClient.fetch(experiencesQuery),
    ]);
    return { about, projects, skillGroups, experiences };
  } catch (err) {
    console.error("Sanity fetch error — using defaults:", err);
    return { about: null, projects: [], skillGroups: [], experiences: [] };
  }
}

export default async function HomePage() {
  const { about, projects, skillGroups, experiences } = await getData();
  return (
    <main>
      <HeroSection name={about?.name} tagline={about?.tagline} stats={about?.stats} email={about?.email} />
      <AboutSection about={about} />
      <SkillsSection skillGroups={skillGroups} />
      <ProjectsSection projects={projects} />
      <ExperienceSection experiences={experiences} />
      <ContactSection about={about} />
    </main>
  );
}
