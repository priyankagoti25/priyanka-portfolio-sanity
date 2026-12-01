import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div
        className="text-[clamp(6rem,18vw,12rem)] font-semibold leading-none tracking-tighter text-line select-none"
        aria-hidden
      >
        404
      </div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        Page <span className="accent-word">not found</span>
      </h1>
      <p className="mt-3 mb-8 max-w-xs text-muted leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary">
        ← Back home
      </Link>
    </main>
  );
}
