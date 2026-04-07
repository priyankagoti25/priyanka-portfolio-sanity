"use client";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import ProjectCard, { Project } from "../ProjectCard";

export default function ProjectsSection({
  projects,
}: {
  projects?: Project[];
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const display = projects || [];

  return (
    <section id="projects" ref={ref} className="py-28 px-6 bg-[#faf8f5]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-[11px] tracking-[0.2em] text-[#c8956c] uppercase font-mono">
            03 / Projects
          </span>
          <div className="h-px flex-1 bg-[#e8e4df]" />
        </motion.div>

        {/* Title + count */}
        <div className="flex justify-between items-end mb-12 flex-wrap gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-display text-[clamp(32px,4vw,48px)] font-bold text-[#1a1a1a] leading-[1.15]"
          >
            Selected <span className="text-[#c8956c] italic">work.</span>
          </motion.h2>

          <span className="text-[13px] text-[#9b9b9b] font-mono">
            {display.length} projects
          </span>
        </div>

        {/* Empty state */}
        {display.length === 0 ? (
          <div className="text-center py-20 text-[#9b9b9b]">
            <p className="text-[15px]">
              No projects yet. Add them in your Sanity Studio at{" "}
              <code className="bg-[#f0e4d8] px-2 py-0.5 rounded-[6px] text-[#c8956c]">
                /studio
              </code>
            </p>
          </div>
        ) : (
          /* Grid */
          <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
            {display.map((project, i) => (
              <ProjectCard
                key={project._id}
                project={project}
                index={i}
                inView={inView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
