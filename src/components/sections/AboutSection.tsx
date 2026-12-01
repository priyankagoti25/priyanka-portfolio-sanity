"use client";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/outline";
import { PortableText } from "@portabletext/react";
import Link from "next/link";

interface AboutData {
  name?: string;
  role?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  available?: boolean;
  bio?: unknown[];
  stats?: { value: string; label: string }[];
  cvUrl?: string;
  github?: string;
}

const defaultBio = [
  "I'm a Frontend Developer with over 5 years of experience crafting scalable, performant web applications...",
  "I've collaborated with cross-functional teams...",
  "I actively use AI developer tools — Claude AI, GitHub Copilot, Cursor...",
];

export default function AboutSection({ about }: { about?: AboutData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.6, delay },
  });

  const contactItems = [
    {
      Icon: MapPinIcon,
      text: about?.location || "Surat, Gujarat, India",
      href: null,
    },
    {
      Icon: EnvelopeIcon,
      text: about?.email || "goti.priyanka25@gmail.com",
      href: `mailto:${about?.email || "goti.priyanka25@gmail.com"}`,
    },
    {
      Icon: PhoneIcon,
      text: about?.phone || "+91 8128804251",
      href: `tel:${about?.phone || "+918128804251"}`,
    },
    {
      Icon: BriefcaseIcon,
      text:
        about?.available !== false
          ? "Open to opportunities"
          : "Not available currently",
      href: null,
    },
  ];

  return (
    <section id="about" ref={ref} className="py-28 px-6 bg-[#faf8f5]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[11px] tracking-[0.2em] text-[#c8956c] uppercase font-mono">
            01 / About
          </span>
          <div className="h-px flex-1 bg-[#e8e4df]" />
        </motion.div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-16 items-start">
          {/* LEFT */}
          <div>
            <motion.h2
              {...fadeUp(0.1)}
              className="font-display text-[clamp(32px,4vw,48px)] font-bold text-[#1a1a1a] leading-[1.15] mb-6"
            >
              Building interfaces{" "}
              <span className="text-[#c8956c] italic">people love to use.</span>
            </motion.h2>

            <motion.div
              {...fadeUp(0.2)}
              className="text-[#6b6b6b] leading-[1.8] text-[15px]"
            >
              {about?.bio && (about.bio as unknown[]).length > 0 ? (
                <PortableText
                  value={
                    about.bio as Parameters<typeof PortableText>[0]["value"]
                  }
                  components={{
                    block: {
                      normal: ({ children }) => (
                        <p className="mb-4">{children}</p>
                      ),
                    },
                    marks: {
                      strong: ({ children }) => (
                        <strong className="text-[#1a1a1a]">{children}</strong>
                      ),
                    },
                  }}
                />
              ) : (
                defaultBio.map((p, i) => (
                  <p key={i} className="mb-4">
                    {p}
                  </p>
                ))
              )}
            </motion.div>

            {/* Contact */}
            <motion.div {...fadeUp(0.35)} className="mt-8 flex flex-col gap-3">
              {contactItems.map(({ Icon, text, href }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#f0e4d8] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[#c8956c]" />
                  </div>

                  {href ? (
                    <Link
                      href={href}
                      className="text-[14px] text-[#6b6b6b] transition-colors duration-200 hover:text-[#c8956c]"
                    >
                      {text}
                    </Link>
                  ) : (
                    <span className="text-[14px] text-[#6b6b6b]">{text}</span>
                  )}
                </div>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div {...fadeUp(0.4)} className="mt-7 flex gap-3 flex-wrap">
              <Link
                href={
                  about?.linkedin ||
                  "https://www.linkedin.com/in/priyanka-goti-/"
                }
                target="_blank"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#d4cfc9] text-[13px] font-medium text-[#1a1a1a] transition-all duration-200 hover:border-[#c8956c] hover:text-[#c8956c]"
              >
                LinkedIn
              </Link>

              <Link
                href={about?.github || "https://github.com/priyankagoti25"}
                target="_blank"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#d4cfc9] text-[13px] font-medium text-[#1a1a1a] transition-all duration-200 hover:border-[#c8956c] hover:text-[#c8956c]"
              >
                GitHub
              </Link>

              {about?.cvUrl && (
                <Link
                  href={about.cvUrl}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1a1a1a] text-white text-[13px] font-medium transition-colors duration-200 hover:bg-[#c8956c]"
                >
                  Download CV
                </Link>
              )}
            </motion.div>
          </div>

          {/* RIGHT CARD */}
          <motion.div {...fadeUp(0.15)} className="relative">
            <div className="relative bg-white rounded-[20px] p-8 border border-[#e8e4df] shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden">
              {/* top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-0.75 bg-gradient-to-r from-[#c8956c] via-[#e8b896] to-[#c8956c]" />

              <div className="font-display text-[20px] font-bold text-[#1a1a1a] mb-1">
                {about?.name || "Priyanka Goti"}
              </div>

              <div className="text-[13px] text-[#c8956c] font-medium mb-7 font-mono">
                {about?.role || "Frontend Developer"}
              </div>

              <div className="flex flex-col gap-3.5">
                {[
                  {
                    label: "Specialization",
                    value: "React.js / JavaScript / TypeScript",
                  },
                  { label: "Experience", value: "5 Years" },
                  {
                    label: "Location",
                    value: about?.location || "Surat, India 🇮🇳",
                  },
                  { label: "Education", value: "B.E. Information Technology" },
                  {
                    label: "University",
                    value:
                      "Sarvjanik College of Engineering & Technoloy - GTU (Gujarat Technological University) India",
                  },
                  { label: "AI Tools", value: "Claude · Copilot · Cursor" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-3 items-start">
                    <span className="text-[11px] text-[#9b9b9b] w-27.5 shrink-0 pt-0.5 font-mono">
                      {label}
                    </span>
                    <span className="text-[14px] text-[#2d2d2d] font-medium">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* availability */}
              <div className="mt-7 inline-flex items-center gap-2 px-4 py-2 bg-[#f0e4d8] rounded-full">
                <div
                  className={`w-2 h-2 rounded-full ${
                    about?.available !== false ? "bg-green-500" : "bg-[#9b9b9b]"
                  }`}
                />
                <span className="text-[12px] font-medium text-[#a0714e]">
                  {about?.available !== false
                    ? "Available for full-time remote roles"
                    : "Not available currently"}
                </span>
              </div>
            </div>

            {/* decorative circles */}
            <div
              aria-hidden
              className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full border-2 border-[#e8e4df] opacity-60"
            />
            <div
              aria-hidden
              className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-[#f0e4d8] opacity-80"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
