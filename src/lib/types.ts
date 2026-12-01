import type { PortableTextBlock } from "@portabletext/react";

export interface Stat {
  value: string;
  label: string;
}

export interface About {
  name?: string;
  role?: string;
  tagline?: string;
  email?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  available?: boolean;
  bio?: PortableTextBlock[];
  photo?: { url?: string };
  stats?: Stat[];
  cvUrl?: string;
}

export interface SkillGroup {
  _id: string;
  category: string;
  description?: string;
  color?: string;
  order?: number;
  skills: string[];
}

export interface Experience {
  _id: string;
  type?: "work" | "education";
  role: string;
  company: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  highlights?: string[];
  tech?: string[];
  order?: number;
}

/** Single source of truth for fallback profile values. */
export const PROFILE = {
  name: "Priyanka Goti",
  role: "Frontend Developer",
  email: "goti.priyanka25@gmail.com",
  location: "Surat, Gujarat, India",
  linkedin: "https://www.linkedin.com/in/priyanka-goti-/",
  github: "https://github.com/priyankagoti25",
  resume: "/resume.pdf",
  years: "5",
  availability: "Open to full-time remote roles",
};
