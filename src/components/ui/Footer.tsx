import { PROFILE } from "@/lib/types";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Footer({
  name = PROFILE.name,
  role = PROFILE.role,
  github = PROFILE.github,
  linkedin = PROFILE.linkedin,
}: {
  name?: string;
  role?: string;
  github?: string;
  linkedin?: string;
}) {
  const year = new Date().getFullYear();
  const social = [
    { label: "GitHub", href: github, Icon: GithubIcon },
    { label: "LinkedIn", href: linkedin, Icon: LinkedinIcon },
  ];

  return (
    <footer className="border-t border-line mt-10">
      <div className="wrap py-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-9 h-9 rounded-lg bg-btn text-btn-fg font-mono text-sm font-bold">
              P
            </span>
            <div>
              <div className="text-sm font-medium leading-tight">{name}</div>
              <div className="mono-label !text-[0.62rem] mt-1">{role}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            {PROFILE.availability}
          </div>

          <div className="flex gap-2">
            {social.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid place-items-center w-9 h-9 rounded-full border border-line text-muted hover:text-fg hover:border-faint transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-line flex flex-wrap justify-between gap-2 mono-label !text-[0.62rem]">
          <span>
            © {year} {name}
          </span>
          <span>Crafted with React, Tailwind CSS &amp; Motion</span>
        </div>
      </div>
    </footer>
  );
}
