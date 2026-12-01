"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, LoaderCircle, Send } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { PROFILE, type About } from "@/lib/types";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactSection({ about }: { about?: About | null }) {
  const email = about?.email || PROFILE.email;
  const github = about?.github || PROFILE.github;
  const linkedin = about?.linkedin || PROFILE.linkedin;
  const resume = about?.cvUrl || PROFILE.resume;

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address is still visible and selectable */
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "", website: "" });
      } else {
        setStatus("error");
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  }

  return (
    <section id="contact" className="py-24">
      <div className="wrap">
        <SectionHeader index="04" label="Contact" />

        <div className="mt-12 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            >
              Have a role worth <span className="accent-word">building</span>?
            </motion.h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              I&apos;m open to full-time remote roles and select freelance work.
              Send a note and I&apos;ll reply to your email directly.
            </p>

            <button
              type="button"
              onClick={copyEmail}
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-card px-5 py-3 font-mono text-sm hover:border-faint transition-colors"
              aria-label="Copy email address"
            >
              {email}
              {copied ? (
                <Check className="w-4 h-4 text-ink" />
              ) : (
                <Copy className="w-4 h-4 text-faint" />
              )}
            </button>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !py-2.5 !px-4 !text-[13px]"
              >
                <GithubIcon /> GitHub
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !py-2.5 !px-4 !text-[13px]"
              >
                <LinkedinIcon /> LinkedIn
              </a>
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost !py-2.5 !px-4 !text-[13px]"
              >
                <ArrowUpRight className="w-4 h-4" /> Resume
              </a>
            </div>

            <div className="mt-10 flex items-center gap-2.5 font-mono text-xs text-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {PROFILE.availability}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="card p-7 md:p-8 hover:!border-line"
          >
            {status === "success" ? (
              <div className="py-14 text-center" role="status">
                <span className="mx-auto grid place-items-center w-14 h-14 rounded-full bg-accent-soft text-ink">
                  <Check className="w-7 h-7" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  Message sent
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Thanks for reaching out. I&apos;ll reply to the email you
                  entered.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="btn-ghost mt-7"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="flex flex-col gap-5"
                noValidate={false}
              >
                <span className="mono-label !text-[0.62rem]">
                  Send a message
                </span>

                <div>
                  <label
                    htmlFor="name"
                    className="mono-label !text-[0.6rem] block mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your name"
                    className="field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mono-label !text-[0.6rem] block mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    required
                    maxLength={200}
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mono-label !text-[0.6rem] block mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={5}
                    placeholder="Tell me about the role or project…"
                    className="field resize-none"
                  />
                </div>

                {/* Honeypot: real visitors never see or fill this */}
                <input
                  name="website"
                  value={form.website}
                  onChange={onChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  className="absolute left-[-9999px] w-px h-px opacity-0"
                />

                {status === "error" && (
                  <p role="alert" className="text-sm text-red-500">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-btn text-btn-fg py-3.5 text-sm font-semibold transition hover:opacity-88 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <LoaderCircle className="w-4 h-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
