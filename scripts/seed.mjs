/**
 * Seed script — updates About, Skill Groups and Experience from Priyanka's resume.
 *
 * Run:
 *   npm run seed            (About + Skills + Experience only)
 *   npm run seed -- --projects   (also re-seeds the 7 starter projects — this
 *                                 OVERWRITES edits you made to them in Studio)
 *
 * Safe by default: it never touches your projects, and it never removes the
 * profile photo or anything else you added to the About document in Studio.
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

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  token,
  useCdn: false,
});

// ── Data (source: resume, Dec 2026) ───────────────────────────────────────────

const aboutFields = {
  name: "Priyanka Goti",
  role: "Frontend Developer",
  tagline:
    "Frontend Developer with 5 years of experience building scalable, high-performance web applications with React.js, JavaScript and TypeScript. I led frontend development on Guardian and Seymour Legal, and I care about clean components, accessible UI and fast load times.",
  email: "goti.priyanka25@gmail.com",
  location: "Surat, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/priyanka-goti-/",
  github: "https://github.com/priyankagoti25",
  available: true,
  bio: [
    {
      _type: "block",
      _key: "bio1",
      style: "normal",
      children: [
        {
          _type: "span",
          _key: "s1",
          text: "I'm a Frontend Developer with ",
          marks: [],
        },
        {
          _type: "span",
          _key: "s2",
          text: "5 years of experience",
          marks: ["strong"],
        },
        {
          _type: "span",
          _key: "s3",
          text: " building web applications used by thousands of people. My core stack is ",
          marks: [],
        },
        {
          _type: "span",
          _key: "s4",
          text: "React.js, JavaScript and TypeScript",
          marks: ["strong"],
        },
        {
          _type: "span",
          _key: "s5",
          text: ", with a focus on UI development, performance and REST API integration.",
          marks: [],
        },
      ],
      markDefs: [],
    },
    {
      _type: "block",
      _key: "bio2",
      style: "normal",
      children: [
        {
          _type: "span",
          _key: "s1",
          text: "I work closely with backend and design teams, and use AI developer tools such as ChatGPT, Claude and GitHub Copilot to speed up development and keep code quality high.",
          marks: [],
        },
      ],
      markDefs: [],
    },
  ],
  stats: [
    { _key: "stat1", value: "5 yrs", label: "Frontend experience" },
    { _key: "stat2", value: "80%", label: "Guardian UI built" },
    { _key: "stat3", value: "30+", label: "UI bugs resolved" },
  ],
};

// Category names are kept the same as before so existing documents are updated, not duplicated.
const skillGroups = [
  {
    category: "Frontend",
    color: "#2bd69f",
    order: 1,
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "React Router",
      "Vue.js",
      "Responsive Design",
      "Cross-Browser Compatibility",
      "Component-Based Architecture",
    ],
  },
  {
    category: "UI & Forms",
    color: "#2bd69f",
    order: 2,
    skills: [
      "Tailwind CSS",
      "Material UI",
      "Headless UI",
      "Bootstrap",
      "Formik",
      "React Hook Form",
      "Yup",
      "Zod",
      "ECharts",
    ],
  },
  {
    category: "State Management",
    color: "#2bd69f",
    order: 3,
    skills: [
      "Redux",
      "Redux Toolkit",
      "Redux Saga",
      "Context API",
      "TanStack Query",
    ],
  },
  {
    category: "Backend & APIs",
    color: "#2bd69f",
    order: 4,
    skills: ["REST APIs", "Axios", "JWT Authentication", "WebSockets"],
  },
  {
    category: "Testing",
    color: "#2bd69f",
    order: 5,
    skills: ["Jest", "React Testing Library", "Vitest", "WCAG Accessibility"],
  },
  {
    category: "Tools & DevOps",
    color: "#2bd69f",
    order: 6,
    skills: [
      "Git",
      "Vite",
      "Webpack",
      "Docker (Basic)",
      "Figma",
      "Chrome DevTools",
      "Vercel",
    ],
  },
  {
    category: "AI Tools",
    color: "#2bd69f",
    order: 7,
    skills: ["ChatGPT", "Claude AI", "GitHub Copilot"],
  },
  {
    category: "Collaboration",
    color: "#2bd69f",
    order: 8,
    skills: ["Agile / Scrum", "Cross-functional Teams", "Remote Collaboration"],
  },
];

// Company + order are kept the same as before so existing documents are updated, not duplicated.
const experiences = [
  {
    type: "work",
    role: "Frontend Developer / React JS Developer",
    company: "Freelancer",
    location: "Remote",
    startDate: "Sep 2025",
    endDate: "Jul 2026",
    order: 1,
    highlights: [
      "Engineered responsive dashboard layouts for Swipe Lounge.",
      "Resolved 30+ UI bugs and fixed a global state management issue.",
      "Improved cross-browser stability across the product.",
    ],
    tech: [
      "JavaScript",
      "TypeScript",
      "React JS",
      "Material UI",
      "React Hook Form",
      "Redux",
      "Redux Saga",
    ],
  },
  {
    type: "work",
    role: "React JS Developer",
    company: "BVM Infotech",
    location: "Surat, India",
    startDate: "Jul 2021",
    endDate: "Aug 2025",
    order: 2,
    highlights: [
      "Built 80% of the UI and frontend features for Guardian from scratch, leading frontend development across Guardian and Seymour Legal with React.js and TypeScript.",
      "Engineered dynamic Edit Easement flows in Seymour Legal, driven by easement status and dynamic API responses, and built new features from scratch to digitize legal case management.",
      "Collaborated with backend and design teams to ship responsive, modern UI with Tailwind CSS and Material UI, integrating REST APIs.",
    ],
    tech: [
      "JavaScript",
      "TypeScript",
      "React JS",
      "Vue JS",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Vercel",
    ],
  },
  {
    type: "education",
    role: "Bachelor of Engineering, Information Technology",
    company: "Gujarat Technological University",
    location: "Surat, Gujarat, India",
    startDate: "2011",
    endDate: "2015",
    order: 3,
    highlights: [],
    tech: [],
  },
];

// Starter projects: only used with --projects
const projects = [
  {
    _type: "project",
    title: "Guardian",
    slug: { _type: "slug", current: "guardian" },
    order: 1,
    featured: true,
    description:
      "A dynamic and secure web platform for security agencies to create accounts, showcase their services, and connect with clients needing professional security solutions.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Guardian is a full-featured B2B platform bridging the gap between security service providers and their clients. Agencies can build detailed service profiles, manage offerings, and receive enquiries from verified clients.",
            marks: [],
          },
        ],
        markDefs: [],
      },
      {
        _type: "block",
        _key: "b2",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Key features include agency onboarding, service catalogue management, client enquiry system, and an admin dashboard for monitoring activity. Built with a focus on performance, trust, and robust authentication flows.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: {
      frontend: ["React JS", "TypeScript", "Tailwind CSS"],
      backend: ["Node JS"],
      tools: [],
    },
    liveUrl: "",
    githubUrl: "",
  },
  {
    _type: "project",
    title: "Seymour Legal",
    slug: { _type: "slug", current: "seymour-legal" },
    order: 2,
    featured: true,
    description:
      "A comprehensive platform helping lawyers efficiently manage client matters and digitize handwritten legal work. Tracks case statuses and streamlines workflow.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Seymour Legal brings law firms into the digital age. The platform allows legal teams to digitize paper-based workflows from client intake to matter resolution.",
            marks: [],
          },
        ],
        markDefs: [],
      },
      {
        _type: "block",
        _key: "b2",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Lawyers can attach documents, set reminders, track billable hours, and collaborate with colleagues — all in one secure environment. A key challenge was designing an intuitive interface for legal professionals while meeting data security requirements.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: {
      frontend: ["React JS", "TypeScript", "React Bootstrap"],
      backend: ["Node JS"],
      tools: [],
    },
    liveUrl: "",
    githubUrl: "",
  },
  {
    _type: "project",
    title: "RushX",
    slug: { _type: "slug", current: "rushx" },
    order: 3,
    featured: true,
    description:
      "A customer engagement platform creating a unified and effective way for brands to better reach, engage, and retain modern customers.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "RushX helps brands cut through the noise with targeted, personalised engagement across multiple touchpoints. The platform provides analytics dashboards, campaign builders, and customer segmentation tools.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: {
      frontend: ["React JS", "TypeScript", "Tailwind CSS"],
      backend: ["Laravel"],
      tools: [],
    },
    liveUrl: "",
    githubUrl: "",
  },
  {
    _type: "project",
    title: "TejedTech",
    slug: { _type: "slug", current: "tejedtech" },
    order: 4,
    featured: false,
    description:
      "An online learning platform where users get certified upon completion and apply for jobs through an integrated recruitment portal.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "TejedTech combines e-learning and recruitment into one seamless experience. Learners progress through structured course modules, complete assessments, and earn digital certificates. The recruitment module matches certified candidates to relevant job postings.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: {
      frontend: ["React.js", "TypeScript", "Material UI"],
      backend: [],
      tools: ["Redux", "Redux Toolkit"],
    },
    liveUrl: "",
    githubUrl: "",
  },
  {
    _type: "project",
    title: "Swipe Lounge",
    slug: { _type: "slug", current: "swipe-lounge" },
    order: 5,
    featured: false,
    description:
      "The best way to save ads forever and create a living ad swipe file. Organizes saved ads from a Chrome Extension into folders and boards.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Swipe Lounge is a research and inspiration tool for marketers and creative directors. Users install the Chrome Extension to save ads they encounter while browsing, then organise their collection into custom folders and boards.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: {
      frontend: ["React JS", "Material UI"],
      backend: ["Node JS"],
      tools: [],
    },
    liveUrl: "",
    githubUrl: "",
  },
  {
    _type: "project",
    title: "Syndicate Digital",
    slug: { _type: "slug", current: "syndicate-digital" },
    order: 6,
    featured: false,
    description:
      "A full-featured ad account management website for digital marketing teams to manage, track, and optimize advertising campaigns.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "Syndicate Digital centralises ad account management across multiple platforms. Marketing teams can connect ad accounts, monitor spend, view performance metrics, and generate reports — all from a single dashboard.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: { frontend: ["Vue.js"], backend: ["Laravel"], tools: [] },
    liveUrl: "",
    githubUrl: "",
  },
  {
    _type: "project",
    title: "E-Metro",
    slug: { _type: "slug", current: "e-metro" },
    order: 7,
    featured: false,
    description:
      "A modern e-commerce shopping website with product catalogue, cart management, and checkout flow.",
    longDescription: [
      {
        _type: "block",
        _key: "b1",
        style: "normal",
        children: [
          {
            _type: "span",
            _key: "s1",
            text: "E-Metro is a full-stack e-commerce platform featuring product listings, filtering, a shopping cart, and a complete checkout process.",
            marks: [],
          },
        ],
        markDefs: [],
      },
    ],
    techStack: { frontend: ["Vue.js"], backend: ["Node.js"], tools: [] },
    liveUrl: "",
    githubUrl: "",
  },
];

// ── Seed ──────────────────────────────────────────────────────────────────────

const withProjects = process.argv.includes("--projects");

async function seed() {
  console.log(
    `\n🌱  Updating Sanity dataset "${dataset}" for project "${projectId}"...\n`,
  );

  // About: patch only the fields above, so the uploaded photo and anything else survives.
  await client.createIfNotExists({ _id: "about-singleton", _type: "about" });
  await client
    .patch("about-singleton")
    .set(aboutFields)
    .unset(["phone"])
    .commit();
  console.log("  ✓  About Me (photo kept, phone removed)");

  for (const sg of skillGroups) {
    const id = `skillGroup-${sg.category.replace(/\s+/g, "-").toLowerCase()}`;
    await client.createIfNotExists({
      _id: id,
      _type: "skillGroup",
      category: sg.category,
    });
    await client
      .patch(id)
      .set({
        category: sg.category,
        color: sg.color,
        order: sg.order,
        skills: sg.skills,
      })
      .commit();
    console.log(`  ✓  Skill Group: ${sg.category}`);
  }

  for (const exp of experiences) {
    const id = `experience-${exp.company.replace(/\s+/g, "-").toLowerCase()}-${exp.order}`;
    await client.createOrReplace({ _type: "experience", ...exp, _id: id });
    console.log(`  ✓  Experience: ${exp.role} @ ${exp.company}`);
  }

  if (withProjects) {
    for (const project of projects) {
      const id = `project-${project.slug.current}`;
      await client.createOrReplace({ ...project, _id: id });
      console.log(`  ✓  Project: ${project.title}`);
    }
  } else {
    console.log(
      "  –  Projects untouched (pass --projects to re-seed the starter projects)",
    );
  }

  console.log("\n✅  Done. Visit /studio to review your content.\n");
}

seed().catch((err) => {
  console.error("\n❌  Seed failed:", err.message);
  process.exit(1);
});
