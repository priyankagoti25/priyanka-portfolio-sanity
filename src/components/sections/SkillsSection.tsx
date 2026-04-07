"use client";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface SkillGroup { _id: string; category: string; color: string; skills: string[]; }

const defaultGroups: SkillGroup[] = [
  { _id: "1", category: "Frontend", color: "#c8956c", skills: ["JavaScript","TypeScript","React.js","Next.js","Vue.js","HTML5","CSS3","Tailwind CSS","Bootstrap","Material UI","Formik","React Hook Form","TanStack Query","WCAG Accessibility"] },
  { _id: "2", category: "State Management", color: "#8b7355", skills: ["Context API","Redux","Redux Toolkit","Redux Saga","Zustand","Vuex"] },
  { _id: "3", category: "Backend & APIs", color: "#6b8b6b", skills: ["Node.js","Express.js","REST APIs","GraphQL","MongoDB","JWT","OAuth","Socket.IO","WebSockets"] },
  { _id: "4", category: "Testing", color: "#7b6b8b", skills: ["Jest","React Testing Library"] },
  { _id: "5", category: "Tools & DevOps", color: "#8b6b6b", skills: ["Git","Vite","Vercel","Docker","VS Code","Figma","Chrome DevTools"] },
  { _id: "6", category: "AI Tools", color: "#5b8b8b", skills: ["ChatGPT","Claude AI","Cursor AI","GitHub Copilot"] },
  { _id: "7", category: "Collaboration", color: "#8b8b5b", skills: ["Agile / Scrum","Cross-functional Teams","Remote Work","Slack","Google Meet"] },
];

const proficiencies = [
  { label: "React.js", pct: 95 },
  { label: "TypeScript", pct: 88 },
  { label: "Next.js", pct: 82 },
  { label: "UI/UX Implementation", pct: 90 },
];

export default function SkillsSection({ skillGroups }: { skillGroups?: SkillGroup[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const groups = skillGroups && skillGroups.length > 0 ? skillGroups : defaultGroups;

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.55, delay },
  });

  return (
    <section id="skills" ref={ref} className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[11px] tracking-[0.2em] text-[#c8956c] uppercase font-mono">
            02 / Skills
          </span>
          <div className="h-px flex-1 bg-[#e8e4df]" />
        </motion.div>

        {/* Title + description */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8 mb-16">
          <motion.h2
            {...fadeUp(0.1)}
            className="font-display text-[clamp(32px,4vw,48px)] font-bold text-[#1a1a1a] leading-[1.15]"
          >
            Technologies I{" "}
            <span className="text-[#c8956c] italic">work with.</span>
          </motion.h2>

          <motion.p
            {...fadeUp(0.2)}
            className="text-[#6b6b6b] leading-[1.75] text-[15px] self-end"
          >
            A broad, modern stack — from pixel-perfect UI to state management,
            real-time features, testing, and AI-assisted development.
          </motion.p>
        </div>

        {/* Skill cards */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
          {groups.map((group, gi) => (
            <motion.div
              key={group._id}
              {...fadeUp(0.1 + gi * 0.07)}
              className="bg-[#faf8f5] rounded-2xl p-6 border border-[#e8e4df] transition-all duration-300 hover:border-[#d4cfc9] hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
            >
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: group.color || "#c8956c" }}
                />
                <span
                  className="text-[11px] tracking-[0.15em] uppercase font-semibold font-mono"
                  style={{ color: group.color || "#c8956c" }}
                >
                  {group.category}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {(group.skills || []).map((skill) => (
                  <span key={skill} className="tech-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Proficiency bars */}
        <motion.div
          {...fadeUp(0.6)}
          className="mt-16 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-7"
        >
          {proficiencies.map(({ label, pct }) => (
            <div key={label}>
              <div className="flex justify-between mb-2">
                <span className="text-[14px] text-[#2d2d2d] font-medium">
                  {label}
                </span>
                <span className="text-[12px] text-[#9b9b9b] font-mono">
                  {pct}%
                </span>
              </div>

              <div className="h-1.5 bg-[#e8e4df] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#c8956c]"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${pct}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                />
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
