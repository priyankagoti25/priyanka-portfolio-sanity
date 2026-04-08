"use client";
import Link from "next/link";
export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#faf8f5] flex flex-col items-center justify-center px-6 text-center">
      <div
        className="font-display text-[clamp(80px,15vw,160px)] font-black leading-none text-[#e8e4df] select-none"
        aria-hidden
      >
        404
      </div>

      <h1 className="font-display text-2xl font-bold text-[#1a1a1a] mt-4 mb-3">
        Page not found
      </h1>

      <p className="text-[#6b6b6b] mb-8 max-w-xs leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1a1a1a] text-white text-sm font-medium no-underline transition hover:bg-[#c8956c]"
      >
        ← Back home
      </Link>
    </main>
  );
}
