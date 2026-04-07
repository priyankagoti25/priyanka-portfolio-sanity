"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(250,248,245,0.92)] backdrop-blur-md border-b border-[#e8e4df]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-[1152px] mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="font-display text-[20px] font-bold text-[#1a1a1a]">
            PG<span className="text-[#c8956c]">.</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={`/${link.href}`}
                  className="text-[14px] text-[#6b6b6b] font-medium transition-colors duration-200 hover:text-[#1a1a1a]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          {/* <Link
            href="mailto:goti.priyanka25@gmail.com"
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-[14px] font-medium bg-[#1a1a1a] text-white transition-colors duration-300 hover:bg-[#c8956c]"
          >
            Hire me
          </Link> */}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex p-2 text-[#1a1a1a]"
          >
            {menuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#faf8f5] pt-20 px-8"
          >
            <ul className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    href={`/${link.href}`}
                    onClick={() => setMenuOpen(false)}
                    className="font-display text-[32px] font-bold text-[#1a1a1a] block transition-colors duration-200 hover:text-[#c8956c]"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-12">
              <Link
                href="mailto:goti.priyanka25@gmail.com"
                onClick={() => setMenuOpen(false)}
                className="inline-flex px-8 py-3 rounded-full text-[14px] font-medium bg-[#1a1a1a] text-white"
              >
                Hire me
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}