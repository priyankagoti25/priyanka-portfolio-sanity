"use client";
import { motion } from "motion/react";
import SectionHeader from "../ui/SectionHeader";
import type { Experience } from "@/lib/types";

export default function ExperienceSection({
  experiences = [],
}: {
  experiences?: Experience[];
}) {
  const work = experiences.filter((e) => e.type !== "education");
  const edu = experiences.filter((e) => e.type === "education");
  const items = [...work, ...edu];

  return (
    <section id="experience" className="py-24">
      <div className="wrap">
        <SectionHeader index="03" label="Experience" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-12 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
        >
          Where I&apos;ve been <span className="accent-word">working</span>.
        </motion.h2>

        {items.length === 0 ? (
          <p className="mt-14 text-sm text-faint">
            Add experience entries in Sanity Studio at <code>/studio</code>.
          </p>
        ) : (
          <ol className="relative mt-14 ml-[7px] border-l border-line pl-8 md:pl-12 space-y-14">
            {items.map((e, i) => {
              const dates = [e.startDate, e.endDate]
                .filter(Boolean)
                .join(" — ");
              const isEdu = e.type === "education";
              return (
                <motion.li
                  key={e._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.05 }}
                  className="relative grid md:grid-cols-[240px_1fr] gap-x-10 gap-y-4"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[41px] md:-left-[57px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-accent bg-bg"
                  />
                  <div>
                    <div className="mono-label">{dates}</div>
                    <div className="mt-4 flex items-center gap-3">
                      <span className="grid place-items-center w-11 h-11 rounded-xl border border-line bg-soft font-semibold text-lg">
                        {e.company.charAt(0)}
                      </span>
                      <div className="flex-1 text-sm leading-tight">
                        <div className="font-medium">{e.company}</div>
                        {e.location && (
                          <div className="text-faint text-xs mt-0.5">
                            {e.location}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {e.role}
                      {isEdu && (
                        <span className="chip ml-3 align-middle">
                          Education
                        </span>
                      )}
                    </h3>

                    {e.highlights && e.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {e.highlights.map((h, k) => (
                          <li
                            key={k}
                            className="flex gap-3 text-[15px] leading-relaxed text-muted"
                          >
                            <span
                              aria-hidden
                              className="mt-[0.6em] w-0 h-0 shrink-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-accent"
                            />
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}

                    {e.tech && e.tech.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {e.tech.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
