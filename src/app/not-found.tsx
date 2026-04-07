"use client";
import Link from "next/link";
export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", background: "#faf8f5", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", textAlign: "center" }}>
      <div className="font-display" style={{ fontSize: "clamp(80px,15vw,160px)", fontWeight: 900, lineHeight: 1, color: "#e8e4df", userSelect: "none" }} aria-hidden>404</div>
      <h1 className="font-display" style={{ fontSize: 32, fontWeight: 700, color: "#1a1a1a", marginTop: 16, marginBottom: 12 }}>Page not found</h1>
      <p style={{ color: "#6b6b6b", marginBottom: 32, maxWidth: 320, lineHeight: 1.6 }}>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 28px", borderRadius: 999, background: "#1a1a1a", color: "white", fontSize: 14, fontWeight: 500, textDecoration: "none" }}>
        ← Back home
      </Link>
    </main>
  );
}
