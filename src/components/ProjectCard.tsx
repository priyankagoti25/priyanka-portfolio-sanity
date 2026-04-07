import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

interface SanityImage {
  url?: string;
  alt?: string;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: SanityImage;
  techStack?: { frontend?: string[]; backend?: string[]; tools?: string[] };
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

const placeholderColors = [
  "#f0e4d8",
  "#dde8e0",
  "#dde0e8",
  "#e8dde0",
  "#e8e8dd",
  "#dde8e8",
];
const placeholderText = [
  "#c8956c",
  "#6b8b6b",
  "#6b6b8b",
  "#8b6b6b",
  "#8b8b5b",
  "#5b8b8b",
];

export default function ProjectCard({
  project,
  index,
  inView,
}: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  const allTech = [
    ...(project.techStack?.frontend || []),
    ...(project.techStack?.backend || []),
    ...(project.techStack?.tools || []),
  ];
  const ci = index % placeholderColors.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="project-card bg-white rounded-[20px] overflow-hidden border border-[#e8e4df] flex flex-col"
    >
      {/* Cover */}
      <div
        className="relative h-50 overflow-hidden shrink-0"
        style={{ background: placeholderColors[ci] }} // dynamic → keep inline
      >
        {project.coverImage?.url ? (
          <Image
            src={project.coverImage.url}
            alt={project.coverImage.alt || project.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-display text-[64px] font-black opacity-30 select-none"
              style={{ color: placeholderText[ci] }} // dynamic
            >
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        {project.featured && (
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[11px] font-semibold text-[#c8956c]">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-[20px] font-bold text-[#1a1a1a] mb-2">
          {project.title}
        </h3>

        <p className="text-[14px] text-[#6b6b6b] leading-[1.65] mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {allTech.slice(0, 5).map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
          {allTech.length > 5 && (
            <span className="tech-tag">+{allTech.length - 5}</span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#f0ece8] pt-4">
          {/* View details */}
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1a1a1a] transition-colors duration-200 hover:text-[#c8956c]"
          >
            View details
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>

          {/* Icons */}
          <div className="flex gap-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-[#9b9b9b] transition-all duration-200 hover:bg-[#f0e4d8] hover:text-[#c8956c]"
              >
                <CodeBracketIcon className="w-4 h-4" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-[#9b9b9b] transition-all duration-200 hover:bg-[#f0e4d8] hover:text-[#c8956c]"
              >
                <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
