"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { About, PROFILE } from "@/lib/types";

const DEFAULT_TAGLINE =
  "Frontend Developer with 5 years of experience building scalable, high-performance web applications with React.js, JavaScript and TypeScript. I led frontend development on Guardian and Seymour Legal, and I care about clean components, accessible UI and fast load times.";

export default function HeroSection({ about }: { about?: About | null }) {
  const initials = (about?.name || PROFILE.name)
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-16">
      {/* soft background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] w-[620px] h-[620px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, var(--accent-soft) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at 30% 30%, black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 30% 30%, black 0%, transparent 70%)",
        }}
      />

      <div className="wrap relative grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 backdrop-blur px-4 py-2 font-mono text-xs text-muted"
          >
            <span className="relative flex w-2 h-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-accent" />
              <span className="relative w-2 h-2 rounded-full bg-accent" />
            </span>
            {PROFILE.availability}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mono-label mt-9"
          >
            {about?.name || PROFILE.name} — Portfolio /{" "}
            {new Date().getFullYear()}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.65 }}
            className="mt-4 text-[clamp(2.4rem,5.2vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
          >
            React interfaces
            <br />
            that feel <span className="accent-word">effortless</span>.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-9 flex items-center gap-3 font-mono text-[13px]"
          >
            <span className="h-px w-10 bg-line" />
            {about?.role || PROFILE.role}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.55 }}
            className="mt-5 max-w-xl text-[17px] leading-[1.7] text-muted"
          >
            {about?.tagline || DEFAULT_TAGLINE}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#work" className="btn-primary">
              View selected work <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="btn-ghost">
              Get in touch
            </a>
            <a
              href={about?.cvUrl || PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-muted hover:text-fg px-2 inline-flex items-center gap-1"
            >
              resume.pdf <ArrowUpRight className="w-3 h-3" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-faint"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {(about?.location || PROFILE.location).split(",").slice(0, 1)}, IN
            </span>
            <span>· 5 yrs in frontend</span>
            <span>· React · JavaScript · TypeScript</span>
          </motion.div>
        </div>

        {/* Right: profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="relative mx-auto w-full max-w-[400px] lg:max-w-[440px]"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[3.5rem] blur-3xl opacity-70"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-soft), transparent 70%)",
            }}
          />
          <div className="relative aspect-square rounded-[2.75rem] border border-line bg-card p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]">
            <div className="relative w-full h-full rounded-[2.1rem] overflow-hidden bg-soft">
              {about?.photo?.url ? (
                <Image
                  src={about?.photo?.url}
                  alt={`${about?.name}, ${about?.role}`}
                  fill
                  priority
                  sizes="(min-width:1024px) 440px, 90vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-serif italic text-[7rem] text-accent/70 select-none">
                    {initials}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* <span className="float-slow absolute -left-3 top-12 rounded-full border border-line bg-card px-3.5 py-1.5 font-mono text-[11px] shadow-sm">
            React.js
          </span> */}
          {/* <span
            className="float-slow absolute -right-3 bottom-16 rounded-full border border-line bg-card px-3.5 py-1.5 font-mono text-[11px] shadow-sm"
            style={{ animationDelay: "1.5s" }}
          >
            TypeScript
          </span> */}
        </motion.div>
      </div>
    </section>
  );
}
