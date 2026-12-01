import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const client = createClient({
  projectId, dataset, apiVersion, useCdn: true,
  token: process.env.SANITY_API_TOKEN,
});

export const serverClient = createClient({
  projectId, dataset, apiVersion, useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});

const builder = imageUrlBuilder(client);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) { return builder.image(source); }

// ── GROQ Queries ──────────────────────────────────────────────────────────────

export const projectsQuery = `
  *[_type == "project"] | order(order asc, _createdAt desc) {
    _id, title, "slug": slug.current, description, longDescription,
    "coverImage": coverImage{ "url": asset->url, alt },
    "images": images[]{ "url": asset->url, alt },
    videoUrl, techStack, liveUrl, githubUrl, featured, order
  }
`;

export const projectBySlugQuery = `
  *[_type == "project" && slug.current == $slug][0] {
    _id, title, "slug": slug.current, description, longDescription,
    "coverImage": coverImage{ "url": asset->url, alt },
    "images": images[]{ "url": asset->url, alt },
    videoUrl, techStack, liveUrl, githubUrl, featured, order
  }
`;

export const aboutQuery = `
  *[_type == "about"][0] {
    _id, name, role, tagline, email, location,
    linkedin, github, available, bio,
    "photo": photo{ "url": asset->url },
    stats, cvUrl
  }
`;

export const skillGroupsQuery = `
  *[_type == "skillGroup"] | order(order asc) {
    _id, category, description, color, order, skills
  }
`;

export const experiencesQuery = `
  *[_type == "experience"] | order(order asc) {
    _id, type, role, company, location, startDate, endDate, highlights, tech, order
  }
`;

export const allProjectSlugsQuery = `*[_type == "project"]{ "slug": slug.current }`;
