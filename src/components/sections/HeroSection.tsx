"use client";
import { motion } from "motion/react";
import {
  ArrowDownIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Stat {
  value: string;
  label: string;
}
interface Props {
  name?: string;
  tagline?: string;
  stats?: Stat[];
  email?: string;
}

const defaultStats: Stat[] = [
  { value: "4+", label: "Years Experience" },
  { value: "5+", label: "Projects Shipped" },
  { value: "React", label: "Primary Stack" },
];

export default function HeroSection({
  name = "Priyanka Goti",
  tagline,
  stats,
  email = "goti.priyanka25@gmail.com",
}: Props) {
  const displayStats = stats && stats.length > 0 ? stats : defaultStats;
  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 pb-10 overflow-hidden">
      {/* Background blobs */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-150 h-150 rounded-full opacity-[0.05] blur-[80px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #c8956c 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-100 h-100 rounded-full opacity-[0.04] blur-[80px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, #c8956c 0%, transparent 70%)",
        }}
      />

      {/* Side label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-3"
      >
        <div className="h-16 w-px bg-[#3a3939]" />
        <span className="text-sm font-bold tracking-[0.2em] text-[#3a3939] uppercase font-mono [writing-mode:vertical-rl]">
          Frontend Developer
        </span>
        <div className="h-16 w-px bg-[#3a3939]" />
      </motion.div>

      <div className="max-w-6xl mx-auto w-full">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-8 bg-[#c8956c]" />
          <span className="text-[13px] tracking-[0.15em] text-[#c8956c] uppercase font-mono">
            Hello, I&apos;m
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-[clamp(56px,10vw,120px)] font-black text-[#1a1a1a] leading-[0.92] tracking-[-0.02em] mb-4"
        >
          {firstName}
          <br />
          <span className="text-[#c8956c] italic">{lastName}</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 max-w-130 text-[18px] text-[#6b6b6b] leading-[1.7] font-light"
        >
          {tagline || (
            <>
              I craft{" "}
              <strong className="text-[#1a1a1a] font-semibold">
                fast, scalable & accessible
              </strong>{" "}
              web experiences — 4+ years turning designs into production-grade
              React apps.
            </>
          )}
        </motion.p>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap gap-10 mt-10 pb-10 border-b border-[#e8e4df]"
        >
          {displayStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-[26px] font-bold text-[#1a1a1a]">
                {stat.value}
              </div>
              <div className="text-[12px] text-[#9b9b9b] tracking-[0.04em] mt-[2px]">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap gap-4 mt-10"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1a1a1a] text-white text-[14px] font-medium transition-colors duration-300 hover:bg-[#c8956c]"
          >
            View my work
            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
          </Link>

          <Link
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#d4cfc9] text-[#1a1a1a] text-[14px] font-medium transition-all duration-300 hover:border-[#c8956c] hover:text-[#c8956c]"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] text-[#9b9b9b] uppercase font-mono">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDownIcon className="w-4 h-4 text-[#9b9b9b]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
