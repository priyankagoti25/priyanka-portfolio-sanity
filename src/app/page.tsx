import {
  serverClient,
  aboutQuery,
  projectsQuery,
  skillGroupsQuery,
  experiencesQuery,
  projectId,
} from "@/lib/sanity";
import HeroSection from "@/components/sections/HeroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import { PROFILE } from "@/lib/types";

export const revalidate = 60;

async function getData() {
  // Sanity not configured yet: render with component defaults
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
    console.error("Sanity fetch error, using defaults:", err);
    return { about: null, projects: [], skillGroups: [], experiences: [] };
  }
}

export default async function HomePage() {
  const { about, projects, skillGroups, experiences } = await getData();
  return (
    <main>
      <HeroSection
        // name={about?.name || PROFILE.name}
        // role={about?.role || PROFILE.role}
        // tagline={about?.tagline}
        // location={about?.location || PROFILE.location}
        // photoUrl={about?.photo?.url}
        about={about}
      />
      <SkillsSection about={about} skillGroups={skillGroups} />
      <ProjectsSection projects={projects} />
      <ExperienceSection experiences={experiences} />
      <ContactSection about={about} />
    </main>
  );
}
