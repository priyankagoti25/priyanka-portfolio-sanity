import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const metadata: Metadata = {
  title: "Priyanka Goti — Frontend Developer",
  description: "Frontend Developer with 4+ years building scalable, performant web applications using React.js, Next.js, TypeScript. Based in Surat, India.",
  keywords: ["Frontend Developer","React Developer","Next.js","TypeScript","Priyanka Goti","Surat"],
  authors: [{ name: "Priyanka Goti" }],
  openGraph: {
    type: "website",
    title: "Priyanka Goti — Frontend Developer",
    description: "Frontend Developer with 4+ years building scalable web applications.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title: "Priyanka Goti — Frontend Developer" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
         <Navbar />
        {children}
        <Footer />
        </body>
    </html>
  );
}
