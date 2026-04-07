"use client";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { BriefcaseIcon, AcademicCapIcon } from "@heroicons/react/24/outline";

interface Experience {
  _id: string;
  type: "work" | "education";
  role: string;
  company: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  highlights?: string[];
  tech?: string[];
}

const defaultExperiences: Experience[] = [
  {
    _id: "1",
    type: "work",
    role: "React JS Developer",
    company: "Freelancer",
    location: "Remote",
    startDate: "Sep 2025",
    endDate: "Present",
    highlights: [
      "Working on Swipe Lounge — fixed dashboard layout and UI bugs.",
      "Refactored legacy class-based components, removed dead code.",
      "REST API integration and project structure optimisation (TejedTech).",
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
    _id: "2",
    type: "work",
    role: "React JS Developer",
    company: "BVM Infotech",
    location: "Surat, India",
    startDate: "Jul 2021",
    endDate: "Aug 2025",
    highlights: [
      "Built and maintained scalable front-end architecture using React.js and TypeScript.",
      "Refactored legacy codebases, improving performance by 30% and reducing bundle size.",
      "Led frontend development on Guardian and Seymour Legal.",
      "Integrated REST APIs and participated in sprint planning and code reviews.",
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
      "Docker",
    ],
  },
  {
    _id: "3",
    type: "education",
    role: "Bachelor of Engineering",
    company: "Gujarat Technological University",
    location: "Surat, Gujarat, India",
    // startDate: "2011",
    // endDate: "2015",
    highlights: [
      "Information Technology branch.",
    ],
    tech: [],
  },
];

export default function ExperienceSection({
  experiences,
}: {
  experiences?: Experience[];
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const display =
    experiences && experiences.length > 0 ? experiences : defaultExperiences;

  return (
    <section id="experience" ref={ref} className="py-28 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-[11px] tracking-[0.2em] text-[#c8956c] uppercase font-mono">
            04 / Experience
          </span>
          <div className="h-px flex-1 bg-[#e8e4df]" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="font-display text-[clamp(32px,4vw,48px)] font-bold text-[#1a1a1a] leading-[1.15] mb-16"
        >
          My journey <span className="text-[#c8956c] italic">so far.</span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-px bg-[#e8e4df]" />

          <div className="flex flex-col gap-8">
            {display.map((exp, i) => (
              <motion.div
                key={exp._id}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.15 }}
                className="flex gap-8"
              >
                {/* Icon */}
                <div className="shrink-0 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-[#f0e4d8] border-2 border-[#e8e4df] flex items-center justify-center">
                    {exp.type === "work" ? (
                      <BriefcaseIcon className="w-5.5 h-5.5 text-[#c8956c]" />
                    ) : (
                      <AcademicCapIcon className="w-5.5 h-5.5 text-[#c8956c]" />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 bg-[#faf8f5] rounded-[20px] p-8 border border-[#e8e4df] mb-2 transition-all duration-300 hover:border-[#d4cfc9] hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                  {/* Header row */}
                  <div className="flex justify-between items-start gap-4 mb-4 flex-wrap">
                    <div>
                      <h3 className="font-display text-[20px] font-bold text-[#1a1a1a] mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-[14px] text-[#c8956c] font-medium">
                        {exp.company}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[12px] text-[#9b9b9b] font-mono mb-0.5">
                        {exp.startDate}
                        {exp.endDate ? ` – ${exp.endDate}` : ""}
                      </div>
                      {exp.location && (
                        <div className="text-[12px] text-[#9b9b9b]">
                          {exp.location}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Highlights */}
                  {(exp.highlights || []).length > 0 && (
                    <ul
                      className={`flex flex-col gap-2 mb-${
                        (exp.tech || []).length ? "5" : "0"
                      }`}
                    >
                      {(exp.highlights || []).map((h, hi) => (
                        <li
                          key={hi}
                          className="flex gap-2.5 text-[14px] text-[#6b6b6b] leading-[1.65]"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#c8956c] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Tech */}
                  {(exp.tech || []).length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {(exp.tech || []).map((t) => (
                        <span key={t} className="tech-tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
