"use client";
export default function Footer({ name = "Priyanka Goti" }: { name?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="py-10 px-6 border-t border-[#e8e4df] bg-white">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="font-display text-[18px] font-bold text-[#1a1a1a]">
          PG<span className="text-[#c8956c]">.</span>
        </div>

        <p className="text-[12px] text-[#9b9b9b] font-mono">
          © {year} {name}. Built with Next.js & ❤️
        </p>

        <div className="flex gap-6">
          {[
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/priyanka-goti-/",
            },
            { label: "Email", href: "mailto:goti.priyanka25@gmail.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-[12px] text-[#9b9b9b] no-underline transition-colors duration-200 hover:text-[#c8956c]"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
