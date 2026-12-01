"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

export interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: { url?: string; alt?: string };
  techStack?: { frontend?: string[]; backend?: string[]; tools?: string[] };
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

function allTech(p: Project) {
  return [
    ...(p.techStack?.frontend || []),
    ...(p.techStack?.backend || []),
    ...(p.techStack?.tools || []),
  ];
}

export default function ProjectsSection({
  projects = [],
}: {
  projects?: Project[];
}) {
  return (
    <section id="work" className="py-24">
      <div className="wrap">
        <SectionHeader
          index="02"
          label="Selected work"
          right={`${String(projects.length).padStart(2, "0")} projects`}
        />

        <div className="mt-12 grid md:grid-cols-[1.2fr_1fr] gap-8 md:gap-16 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
          >
            Things I&apos;ve <span className="accent-word">built</span>.
          </motion.h2>
          <p className="text-muted leading-relaxed">
            Each project page covers the problem, my role and the stack.
          </p>
        </div>

        {projects.length === 0 ? (
          <p className="mt-14 text-sm text-faint">
            No projects yet. Add them in Sanity Studio at <code>/studio</code>.
          </p>
        ) : (
          <ul className="mt-12 border-t border-line">
            {projects.map((p, i) => {
              const tech = allTech(p);
              return (
                <motion.li
                  key={p._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: Math.min(i, 5) * 0.04 }}
                  className="border-b border-line"
                >
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group grid items-center gap-x-6 gap-y-3 py-7 px-2 -mx-2 rounded-2xl transition-colors hover:bg-soft md:grid-cols-[56px_minmax(0,1.1fr)_minmax(0,1fr)_44px] grid-cols-[40px_minmax(0,1fr)_44px]"
                  >
                    <span className="font-mono text-xs text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-2xl font-semibold tracking-tight">
                          {p.title}
                        </h3>
                        {p.featured && (
                          <span className="chip !text-ink !border-accent/40">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted leading-relaxed line-clamp-2">
                        {p.description}
                      </p>
                    </div>

                    <div className="hidden md:flex flex-wrap gap-1.5">
                      {tech.slice(0, 5).map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                      {tech.length > 5 && (
                        <span className="chip">+{tech.length - 5}</span>
                      )}
                    </div>

                    <span className="grid place-items-center w-10 h-10 rounded-full border border-line text-muted transition group-hover:bg-btn group-hover:text-btn-fg group-hover:border-transparent">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
