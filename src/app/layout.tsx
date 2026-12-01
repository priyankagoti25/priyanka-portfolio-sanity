import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { serverClient, aboutQuery, projectId } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Priyanka Goti — Frontend Developer",
  description:
    "Frontend Developer with 5 years of experience building scalable, high-performance web applications with React.js, JavaScript and TypeScript. Based in Surat, India. Open to full-time remote roles.",
  keywords: [
    "Frontend Developer",
    "React Developer",
    "React.js",
    "TypeScript",
    "Priyanka Goti",
    "Surat",
    "Remote",
  ],
  authors: [{ name: "Priyanka Goti" }],
  openGraph: {
    type: "website",
    title: "Priyanka Goti — Frontend Developer",
    description:
      "Frontend Developer with 5 years of experience building scalable web applications with React.js, JavaScript and TypeScript.",
  },
  twitter: {
    card: "summary",
    title: "Priyanka Goti — Frontend Developer",
  },
  robots: { index: true, follow: true },
};

// Runs before paint so the saved theme never flashes. Default is light.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
async function getData() {
  // Sanity not configured yet: render with component defaults
  if (projectId === "placeholder") {
    return { about: null, projects: [], skillGroups: [], experiences: [] };
  }
  try {
    const aboutData = await serverClient.fetch(aboutQuery);
    return { about: aboutData };
  } catch (err) {
    console.error("Sanity fetch error, using defaults:", err);
    return { about: null, projects: [], skillGroups: [], experiences: [] };
  }
}
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { about } = await getData();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar about={about} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
