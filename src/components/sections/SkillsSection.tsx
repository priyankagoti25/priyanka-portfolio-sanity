"use client";
import { motion } from "motion/react";
import { PortableText } from "@portabletext/react";
import {
  Code2,
  Layers,
  Monitor,
  Server,
  FlaskConical,
  Wrench,
  Sparkles,
  Users,
  Palette,
  Zap,
  Cpu,
} from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import type { About, SkillGroup, Stat } from "@/lib/types";
import { PROFILE } from "@/lib/types";

const DEFAULT_STATS: Stat[] = [
  { value: "5 yrs", label: "Frontend experience" },
  { value: "80%", label: "Guardian UI built" },
  { value: "30+", label: "UI bugs resolved" },
];

const DESCRIPTIONS: Record<string, string> = {
  frontend:
    "5 years building responsive, accessible interfaces in React, JavaScript and TypeScript, from component architecture to cross-browser polish. Component libraries and form handling that keep screens consistent and validation predictable.",
  "state management":
    "Predictable client state and cached server data that stay simple as the app grows.",
  "backend & apis":
    "REST API integration, JWT authentication and WebSockets for live data.",
  testing:
    "Unit and component tests built around how users actually use the UI.",
  "tools & devops":
    "A short path from commit to production: Git, Vite, Docker basics and Vercel.",
  "ai tools":
    "ChatGPT, Claude and Copilot used to move faster without lowering code quality.",
  collaboration:
    "Agile teams, remote-first communication and close work with design and backend.",
};

const ICON_CLASS = "w-[18px] h-[18px]";

function CategoryIcon({ category }: { category: string }) {
  const c = category.toLowerCase();
  if (c.includes("state")) return <Layers className={ICON_CLASS} />;
  if (c.includes("backend") || c.includes("api"))
    return <Server className={ICON_CLASS} />;
  if (c.includes("test")) return <FlaskConical className={ICON_CLASS} />;
  if (/^ai\b/.test(c)) return <Sparkles className={ICON_CLASS} />;
  if (c.includes("tool") || c.includes("devops"))
    return <Wrench className={ICON_CLASS} />;
  if (c.includes("collab")) return <Users className={ICON_CLASS} />;
  if (c.includes("ui") || c.includes("design"))
    return <Palette className={ICON_CLASS} />;
  if (c.includes("front")) return <Monitor className={ICON_CLASS} />;
  return <Code2 className={ICON_CLASS} />;
}

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: Math.min(i, 6) * 0.06 },
  }),
};

function GroupCard({ g, i, big }: { g: SkillGroup; i: number; big?: boolean }) {
  const desc = g.description || DESCRIPTIONS[g.category.toLowerCase()];
  const limit = big ? 14 : 8;
  const shown = g.skills.slice(0, limit);
  const extra = g.skills.length - shown.length;

  return (
    <motion.div
      variants={fade}
      custom={i}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={`card relative overflow-hidden p-7 flex flex-col ${
        big ? "lg:col-span-2 lg:row-span-2 lg:p-9" : ""
      }`}
    >
      {big && (
        <div
          aria-hidden
          className="absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--accent-soft), transparent 70%)",
          }}
        />
      )}
      <div className="relative flex items-start justify-between">
        <span className="grid place-items-center w-10 h-10 rounded-xl border border-line bg-soft">
          <CategoryIcon category={g.category} />
        </span>
        <span className="font-mono text-xs text-faint">
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>
      <h3
        className={`relative mt-6 font-semibold tracking-tight ${
          big ? "text-3xl" : "text-xl"
        }`}
      >
        {g.category}
      </h3>
      {desc && (
        <p
          className={`relative mt-3 text-muted leading-relaxed ${
            big ? "text-base max-w-xl" : "text-sm"
          }`}
        >
          {desc}
        </p>
      )}
      <div className="relative mt-auto pt-6 flex flex-wrap gap-1.5">
        {shown.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
        {extra > 0 && <span className="chip">+{extra}</span>}
      </div>
    </motion.div>
  );
}

export default function SkillsSection({
  about,
  skillGroups,
}: {
  about?: About | null;
  skillGroups?: SkillGroup[];
}) {
  const groups = (skillGroups || []).filter((g) => g.skills?.length);
  const stats = about?.stats?.length ? about.stats : DEFAULT_STATS;
  const [first, second, third, ...rest] = groups;
  const lead = [first, second, third].filter(Boolean) as SkillGroup[];
  const bio = about?.bio;

  return (
    <section id="expertise" className="py-24">
      <div className="wrap">
        <SectionHeader index="01" label="Expertise" />

        <div className="mt-12 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
          >
            What I do, and the <span className="accent-word">tools</span> I
            reach for.
          </motion.h2>
          <div className="text-muted leading-relaxed space-y-3 [&_strong]:text-fg [&_strong]:font-medium">
            {bio?.length ? (
              <PortableText value={bio} />
            ) : (
              <p>
                A focused stack built over 5 years of shipping production
                interfaces, from admin platforms to legal case management tools.
              </p>
            )}
          </div>
        </div>

        {groups.length === 0 ? (
          <p className="mt-14 text-sm text-faint">
            Add skill groups in Sanity Studio (<code>/studio</code>) to show
            your stack here.
          </p>
        ) : (
          <div className="mt-14 grid gap-5 lg:grid-cols-3 grid-flow-row-dense">
            <motion.div
              variants={fade}
              custom={3}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="card p-7 lg:col-span-3 flex flex-col justify-between gap-10"
            >
              <div className="flex items-center justify-between">
                <span className="mono-label">Track record</span>
                <Zap className="w-4 h-4 text-accent" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label}>
                    <div className="text-4xl md:text-5xl font-semibold tracking-tight">
                      {s.value}
                    </div>
                    <div className="mono-label !text-[0.6rem] mt-1.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            {lead[0] && <GroupCard g={lead[0]} i={0} big />}
            {lead[1] && <GroupCard g={lead[1]} i={1} />}
            {lead[2] && <GroupCard g={lead[2]} i={2} />}

            {/* Track record */}

            {rest.map((g, k) => (
              <GroupCard key={g._id} g={g} i={k + 3} />
            ))}

            {/* Currently */}
            <motion.div
              variants={fade}
              custom={4}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="card p-7 lg:col-span-3 flex flex-wrap items-center gap-5"
            >
              <Cpu className="w-5 h-5 text-accent shrink-0" />
              <div className="flex-1 min-w-[260px]">
                <div className="mono-label !text-[0.6rem]">Currently</div>
                <p className="mt-1.5 text-lg leading-snug">
                  <span className="text-ink font-medium">
                    {PROFILE.availability}.
                  </span>{" "}
                  {/* Recently freelancing on Swipe Lounge dashboards with React,
                  TypeScript and Material UI. */}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Available
              </span>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
