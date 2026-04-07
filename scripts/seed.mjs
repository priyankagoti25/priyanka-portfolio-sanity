/**
 * Seed script — populates your Sanity dataset with Priyanka's resume data.
 *
 * Run:
 *   node scripts/seed.mjs
 *
 * Requirements:
 *   - .env.local must have NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN
 *   - Token must have "Editor" or "Administrator" permissions
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env.local manually
function loadEnv() {
  try {
    const env = readFileSync(resolve(__dirname, "../.env.local"), "utf8");
    for (const line of env.split("\n")) {
      const [key, ...rest] = line.split("=");
      if (key && rest.length && !key.startsWith("#")) {
        process.env[key.trim()] = rest.join("=").trim();
      }
    }
  } catch {
    console.log("No .env.local found, using process.env");
  }
}
loadEnv();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const token = process.env.SANITY_API_TOKEN;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

if (!projectId || projectId === "placeholder") {
  console.error("❌  NEXT_PUBLIC_SANITY_PROJECT_ID is not set in .env.local");
  process.exit(1);
}
if (!token) {
  console.error("❌  SANITY_API_TOKEN is not set in .env.local");
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion: "2024-01-01", token, useCdn: false });

// ── Data ──────────────────────────────────────────────────────────────────────

const about = {
  _id: "about-singleton",
  _type: "about",
  name: "Priyanka Goti",
  role: "Frontend Developer",
  tagline: "I craft fast, scalable & accessible web experiences — 4+ years turning designs into production-grade React apps.",
  email: "goti.priyanka25@gmail.com",
  phone: "+91 8128804251",
  location: "Surat, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/priyanka-goti-/",
  available: true,
  bio: [
    { _type: "block", _key: "bio1", style: "normal", children: [{ _type: "span", _key: "s1", text: "I'm a Frontend Developer with over ", marks: [] }, { _type: "span", _key: "s2", text: "4+ years of experience", marks: ["strong"] }, { _type: "span", _key: "s3", text: " crafting scalable, performant web applications. My core expertise is in ", marks: [] }, { _type: "span", _key: "s4", text: "React.js", marks: ["strong"] }, { _type: "span", _key: "s5", text: " and ", marks: [] }, { _type: "span", _key: "s6", text: "TypeScript", marks: ["strong"] }, { _type: "span", _key: "s7", text: ", paired with a strong sense of design and UX.", marks: [] }], markDefs: [] },
    { _type: "block", _key: "bio2", style: "normal", children: [{ _type: "span", _key: "s1", text: "I've collaborated with cross-functional teams on everything from e-commerce platforms to legal management systems — always focusing on clean architecture, accessibility (WCAG), and measurable performance improvements.", marks: [] }], markDefs: [] },
    { _type: "block", _key: "bio3", style: "normal", children: [{ _type: "span", _key: "s1", text: "I actively use ", marks: [] }, { _type: "span", _key: "s2", text: "AI developer tools", marks: ["strong"] }, { _type: "span", _key: "s3", text: " — Claude AI, GitHub Copilot, Cursor — to accelerate development and maintain high code quality.", marks: [] }], markDefs: [] },
  ],
  stats: [
    { _key: "stat1", value: "4+", label: "Years Experience" },
    { _key: "stat2", value: "10+", label: "Projects Shipped" },
    { _key: "stat3", value: "React", label: "Primary Stack" },
  ],
};

const skillGroups = [
  { _type: "skillGroup", category: "Frontend", color: "#c8956c", order: 1, skills: ["JavaScript", "TypeScript", "React.js", "Next.js", "Vue.js (Vue 2)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Material UI", "Formik", "React Hook Form", "Yup", "TanStack Query", "WCAG Accessibility"] },
  { _type: "skillGroup", category: "State Management", color: "#8b7355", order: 2, skills: ["Context API", "Redux", "Redux Toolkit", "Redux Saga", "Zustand", "Vuex"] },
  { _type: "skillGroup", category: "Backend & APIs", color: "#6b8b6b", order: 3, skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "MongoDB", "JWT", "OAuth", "Socket.IO", "WebSockets"] },
  { _type: "skillGroup", category: "Testing", color: "#7b6b8b", order: 4, skills: ["Jest", "React Testing Library"] },
  { _type: "skillGroup", category: "Tools & DevOps", color: "#8b6b6b", order: 5, skills: ["Git", "Vite", "Vercel", "Docker", "VS Code", "Figma", "Chrome DevTools"] },
  { _type: "skillGroup", category: "AI Tools", color: "#5b8b8b", order: 6, skills: ["ChatGPT", "Claude AI", "Cursor AI", "GitHub Copilot"] },
  { _type: "skillGroup", category: "Collaboration", color: "#8b8b5b", order: 7, skills: ["Agile / Scrum", "Cross-functional Teams", "Remote Work", "Slack", "Google Meet"] },
];

const experiences = [
  { _type: "experience", type: "work", role: "React JS Developer", company: "Freelancer", location: "Remote", startDate: "Sep 2025", endDate: "Present", order: 1, highlights: ["Working on Swipe Lounge — fixed dashboard layout and UI bugs.", "Refactored legacy class-based components, removed dead code.", "REST API integration and project structure optimisation (TejedTech)."], tech: ["JavaScript", "TypeScript", "React JS", "Material UI", "React Hook Form", "Redux", "Redux Saga"] },
  { _type: "experience", type: "work", role: "React JS Developer", company: "BVM Infotech", location: "Surat, India", startDate: "Jul 2021", endDate: "Aug 2025", order: 2, highlights: ["Built and maintained scalable front-end architecture for production apps using React.js and TypeScript.", "Refactored legacy codebases, improving performance by 30% and reducing bundle size.", "Led frontend development on key projects including Guardian and Seymour Legal.", "Integrated REST APIs and participated in sprint planning and code reviews."], tech: ["JavaScript", "TypeScript", "React JS", "Vue JS", "Tailwind CSS", "Bootstrap", "Material UI", "Vercel", "Docker"] },
  { _type: "experience", type: "education", role: "Bachelor of Engineering — Information Technology", company: "Gujarat Technological University", location: "Surat, Gujarat, India", startDate: "2011", endDate: "2015", order: 3, highlights: ["Information Technology branch.", "Strong foundation in software engineering, data structures, and web technologies."], tech: [] },
];

const projects = [
  { _type: "project", title: "Guardian", slug: { _type: "slug", current: "guardian" }, order: 1, featured: true, description: "A dynamic and secure web platform for security agencies to create accounts, showcase their services, and connect with clients needing professional security solutions.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "Guardian is a full-featured B2B platform bridging the gap between security service providers and their clients. Agencies can build detailed service profiles, manage offerings, and receive enquiries from verified clients.", marks: [] }], markDefs: [] }, { _type: "block", _key: "b2", style: "normal", children: [{ _type: "span", _key: "s1", text: "Key features include agency onboarding, service catalogue management, client enquiry system, and an admin dashboard for monitoring activity. Built with a focus on performance, trust, and robust authentication flows.", marks: [] }], markDefs: [] }], techStack: { frontend: ["React JS", "TypeScript", "Tailwind CSS"], backend: ["Node JS"], tools: [] }, liveUrl: "", githubUrl: "" },
  { _type: "project", title: "Seymour Legal", slug: { _type: "slug", current: "seymour-legal" }, order: 2, featured: true, description: "A comprehensive platform helping lawyers efficiently manage client matters and digitize handwritten legal work. Tracks case statuses and streamlines workflow.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "Seymour Legal brings law firms into the digital age. The platform allows legal teams to digitize paper-based workflows from client intake to matter resolution.", marks: [] }], markDefs: [] }, { _type: "block", _key: "b2", style: "normal", children: [{ _type: "span", _key: "s1", text: "Lawyers can attach documents, set reminders, track billable hours, and collaborate with colleagues — all in one secure environment. A key challenge was designing an intuitive interface for legal professionals while meeting data security requirements.", marks: [] }], markDefs: [] }], techStack: { frontend: ["React JS", "TypeScript", "React Bootstrap"], backend: ["Node JS"], tools: [] }, liveUrl: "", githubUrl: "" },
  { _type: "project", title: "RushX", slug: { _type: "slug", current: "rushx" }, order: 3, featured: true, description: "A customer engagement platform creating a unified and effective way for brands to better reach, engage, and retain modern customers.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "RushX helps brands cut through the noise with targeted, personalised engagement across multiple touchpoints. The platform provides analytics dashboards, campaign builders, and customer segmentation tools.", marks: [] }], markDefs: [] }], techStack: { frontend: ["React JS", "TypeScript", "Tailwind CSS"], backend: ["Laravel"], tools: [] }, liveUrl: "", githubUrl: "" },
  { _type: "project", title: "TejedTech", slug: { _type: "slug", current: "tejedtech" }, order: 4, featured: false, description: "An online learning platform where users get certified upon completion and apply for jobs through an integrated recruitment portal.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "TejedTech combines e-learning and recruitment into one seamless experience. Learners progress through structured course modules, complete assessments, and earn digital certificates. The recruitment module matches certified candidates to relevant job postings.", marks: [] }], markDefs: [] }], techStack: { frontend: ["React.js", "TypeScript", "Material UI"], backend: [], tools: ["Redux", "Redux Toolkit"] }, liveUrl: "", githubUrl: "" },
  { _type: "project", title: "Swipe Lounge", slug: { _type: "slug", current: "swipe-lounge" }, order: 5, featured: false, description: "The best way to save ads forever and create a living ad swipe file. Organizes saved ads from a Chrome Extension into folders and boards.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "Swipe Lounge is a research and inspiration tool for marketers and creative directors. Users install the Chrome Extension to save ads they encounter while browsing, then organise their collection into custom folders and boards.", marks: [] }], markDefs: [] }], techStack: { frontend: ["React JS", "Material UI"], backend: ["Node JS"], tools: [] }, liveUrl: "", githubUrl: "" },
  { _type: "project", title: "Syndicate Digital", slug: { _type: "slug", current: "syndicate-digital" }, order: 6, featured: false, description: "A full-featured ad account management website for digital marketing teams to manage, track, and optimize advertising campaigns.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "Syndicate Digital centralises ad account management across multiple platforms. Marketing teams can connect ad accounts, monitor spend, view performance metrics, and generate reports — all from a single dashboard.", marks: [] }], markDefs: [] }], techStack: { frontend: ["Vue.js"], backend: ["Laravel"], tools: [] }, liveUrl: "", githubUrl: "" },
  { _type: "project", title: "E-Metro", slug: { _type: "slug", current: "e-metro" }, order: 7, featured: false, description: "A modern e-commerce shopping website with product catalogue, cart management, and checkout flow.", longDescription: [{ _type: "block", _key: "b1", style: "normal", children: [{ _type: "span", _key: "s1", text: "E-Metro is a full-stack e-commerce platform featuring product listings, filtering, a shopping cart, and a complete checkout process.", marks: [] }], markDefs: [] }], techStack: { frontend: ["Vue.js"], backend: ["Node.js"], tools: [] }, liveUrl: "", githubUrl: "" },
];

// ── Seed ──────────────────────────────────────────────────────────────────────

async function seed() {
  console.log(`\n🌱  Seeding Sanity dataset "${dataset}" for project "${projectId}"...\n`);

  // About (singleton — createOrReplace by fixed _id)
  await client.createOrReplace(about);
  console.log("  ✓  About Me");

  // Skill groups
  for (const sg of skillGroups) {
    await client.create({ ...sg, _id: `skillGroup-${sg.category.replace(/\s+/g, "-").toLowerCase()}` }).catch(() =>
      client.createOrReplace({ ...sg, _id: `skillGroup-${sg.category.replace(/\s+/g, "-").toLowerCase()}` })
    );
    console.log(`  ✓  Skill Group: ${sg.category}`);
  }

  // Experiences
  for (const exp of experiences) {
    const id = `experience-${exp.company.replace(/\s+/g, "-").toLowerCase()}-${exp.order}`;
    await client.createOrReplace({ ...exp, _id: id });
    console.log(`  ✓  Experience: ${exp.role} @ ${exp.company}`);
  }

  // Projects
  for (const project of projects) {
    const id = `project-${project.slug.current}`;
    await client.createOrReplace({ ...project, _id: id });
    console.log(`  ✓  Project: ${project.title}`);
  }

  console.log("\n✅  Seed complete! Visit /studio to view and edit your content.\n");
}

seed().catch((err) => {
  console.error("\n❌  Seed failed:", err.message);
  process.exit(1);
});
