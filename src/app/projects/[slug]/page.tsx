import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  CodeBracketIcon,
} from "@heroicons/react/24/outline";
import { PortableText } from "@portabletext/react";
import {
  serverClient,
  projectBySlugQuery,
  allProjectSlugsQuery,
} from "@/lib/sanity";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const slugs = await serverClient.fetch(allProjectSlugsQuery);
    return (slugs || []).map((s: { slug: string }) => ({ slug: s.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await serverClient.fetch(projectBySlugQuery, { slug });
    if (!project) return { title: "Project Not Found" };
    return {
      title: `${project.title} — Priyanka Goti`,
      description: project.description,
      openGraph: {
        title: project.title,
        description: project.description,
        images: project.coverImage?.url
          ? [{ url: project.coverImage.url }]
          : [],
      },
    };
  } catch {
    return { title: "Project" };
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let project;
  try {
    project = await serverClient.fetch(projectBySlugQuery, { slug });
  } catch {
    notFound();
  }
  if (!project) notFound();

  const allTech = [
    ...(project.techStack?.frontend || []),
    ...(project.techStack?.backend || []),
    ...(project.techStack?.tools || []),
  ];

  return (
    <>
      <main className="min-h-screen bg-[#faf8f5] pt-24 pb-20">
        <div className="max-w-215 mx-auto px-6">
          {/* Back */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-[13px] text-[#9b9b9b] no-underline mb-10 px-4 py-2 rounded-lg border border-[#e8e4df] transition-all duration-200 hover:border-[#c8956c] hover:text-[#c8956c]"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            Back to projects
          </Link>

          {/* Header */}
          <div className="mb-10">
            {project.featured && (
              <span className="inline-block mb-4 px-[14px] py-1 rounded-full bg-[#f0e4d8] text-[12px] font-semibold text-[#c8956c]">
                Featured Project
              </span>
            )}

            <h1 className="font-display text-[clamp(36px,6vw,64px)] font-black text-[#1a1a1a] leading-none mb-4">
              {project.title}
            </h1>

            <p className="text-[17px] text-[#6b6b6b] leading-[1.7] max-w-[640px] mb-6">
              {project.description}
            </p>

            {/* Links */}
            <div className="flex gap-3 flex-wrap">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-[10px] rounded-full bg-[#1a1a1a] text-white text-[13px] font-medium no-underline transition-colors duration-300 hover:bg-[#c8956c]"
                >
                  <ArrowTopRightOnSquareIcon className="w-[15px] h-[15px]" />
                  Live Site
                </a>
              )}
              {project.videoUrl && (
                <Link
                  href={project.videoUrl}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-5 py-[10px] rounded-full bg-[#1a1a1a] text-white text-[13px] font-medium no-underline transition-colors duration-300 hover:bg-[#c8956c]"
                >
                  Click here to see project video
                </Link>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-[10px] rounded-full border border-[#d4cfc9] text-[#1a1a1a] text-[13px] font-medium no-underline transition-all duration-200 hover:border-[#c8956c] hover:text-[#c8956c]"
                >
                  <CodeBracketIcon className="w-[15px] h-[15px]" />
                  GitHub
                </a>
              )}
            </div>
          </div>
          {/* Cover image */}
          {project.coverImage?.url && (
            <div className="relative w-full h-100 rounded-[20px] overflow-hidden mb-10 bg-[#f0e4d8]">
              <Image
                src={project.coverImage.url}
                alt={project.coverImage.alt || project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Tech stack */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4 mb-10">
            {[
              { label: "Frontend", items: project.techStack?.frontend },
              { label: "Backend", items: project.techStack?.backend },
              { label: "Tools", items: project.techStack?.tools },
            ]
              .filter((g) => g.items && g.items.length > 0)
              .map((group) => (
                <div
                  key={group.label}
                  className="bg-white rounded-2xl p-5 border border-[#e8e4df]"
                >
                  <div className="text-[11px] text-[#c8956c] uppercase tracking-[0.15em] font-mono mb-3">
                    {group.label}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(group.items || []).map((t: string) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>

          {/* All tech as flat tags */}
          {allTech.length > 0 && (
            <div className="mb-10 p-6 bg-white rounded-2xl border border-[#e8e4df]">
              <div className="text-[11px] text-[#9b9b9b] font-mono mb-3">
                FULL STACK
              </div>

              <div className="flex flex-wrap gap-2">
                {allTech.map((t) => (
                  <span key={t} className="tech-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Long description */}
          {project.longDescription &&
            (project.longDescription as unknown[]).length > 0 && (
              <div className="bg-white rounded-[20px] p-10 border border-[#e8e4df] mb-10">
                <h2 className="font-display text-[26px] font-bold text-[#1a1a1a] mb-5">
                  About this project
                </h2>

                <div className="text-[#6b6b6b] leading-[1.8] text-[15px]">
                  <PortableText
                    value={project.longDescription}
                    components={{
                      block: {
                        normal: ({ children }) => (
                          <p className="mb-4">{children}</p>
                        ),
                        h2: ({ children }) => (
                          <h2 className="font-display text-[22px] font-bold text-[#1a1a1a] mt-7 mb-3">
                            {children}
                          </h2>
                        ),
                        h3: ({ children }) => (
                          <h3 className="text-[18px] font-semibold text-[#1a1a1a] mt-5 mb-2">
                            {children}
                          </h3>
                        ),
                      },
                      list: {
                        bullet: ({ children }) => (
                          <ul className="pl-5 mb-4 list-disc">{children}</ul>
                        ),
                      },
                      listItem: {
                        bullet: ({ children }) => (
                          <li className="mb-2">{children}</li>
                        ),
                      },
                      marks: {
                        strong: ({ children }) => (
                          <strong className="text-[#1a1a1a] font-semibold">
                            {children}
                          </strong>
                        ),
                        em: ({ children }) => <em>{children}</em>,
                        link: ({ value, children }) => (
                          <a
                            href={value?.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#c8956c] underline"
                          >
                            {children}
                          </a>
                        ),
                      },
                    }}
                  />
                </div>
              </div>
            )}

          {/* Gallery */}
          {project.images && project.images.length > 0 && (
            <div>
              <h2 className="font-display text-[26px] font-bold text-[#1a1a1a] mb-6">
                Gallery
              </h2>

              <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
                {project.images.map(
                  (img: { url?: string; alt?: string }, i: number) =>
                    img.url && (
                      <div
                        key={i}
                        className="relative h-55 rounded-[14px] overflow-hidden bg-[#f0e4d8]"
                      >
                        <Image
                          src={img.url}
                          alt={
                            img.alt || `${project.title} screenshot ${i + 1}`
                          }
                          fill
                          className="object-cover"
                        />
                      </div>
                    ),
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
