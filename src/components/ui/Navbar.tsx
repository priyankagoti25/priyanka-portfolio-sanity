"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { About, PROFILE } from "@/lib/types";
import {
  serverClient,
  aboutQuery,
  projectsQuery,
  skillGroupsQuery,
  experiencesQuery,
  projectId,
} from "@/lib/sanity";

const links = [
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage can be blocked; theme still applies for this visit */
  }
}

export default function Navbar({ about }: { about: About | null }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-bg/85 backdrop-blur-md border-b border-line"
          : "border-b border-transparent"
      }`}
    >
      <nav className="wrap h-16 grid grid-cols-[1fr_auto_1fr] items-center">
        <Link
          href="/"
          className="flex items-center gap-3 w-fit"
          aria-label="Home"
        >
          <span className="grid place-items-center w-7 h-7 rounded-lg bg-btn text-btn-fg font-mono text-sm font-bold">
            P
          </span>
          <span className="font-mono text-sm font-medium tracking-tight hidden sm:inline">
            priyanka<span className="text-accent">-</span>goti
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-1 rounded-full border border-line bg-card/70 backdrop-blur p-1">
          {links.map((l) => (
            <li key={l.id}>
              <Link
                href={`/#${l.id}`}
                className={`block rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  active === l.id
                    ? "bg-soft text-fg"
                    : "text-muted hover:text-fg"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-3 col-start-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="grid place-items-center w-9 h-9 rounded-full text-muted hover:text-fg hover:bg-soft transition-colors"
          >
            <Moon className="w-4 h-4 dark:hidden" />
            <Sun className="w-4 h-4 hidden dark:block" />
          </button>
          <a
            href={about?.cvUrl || PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-full bg-btn text-btn-fg px-4 py-2 text-[13px] font-semibold hover:opacity-85 transition-opacity"
          >
            Resume <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="md:hidden grid place-items-center w-9 h-9 rounded-full hover:bg-soft"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden wrap pb-6">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg font-medium hover:bg-soft"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={about?.cvUrl || PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4"
          >
            Resume <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
