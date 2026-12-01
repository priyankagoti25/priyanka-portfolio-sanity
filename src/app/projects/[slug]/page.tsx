import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PortableText } from "@portabletext/react";
import { GithubIcon } from "@/components/ui/Icons";
import {
  serverClient,
  projectBySlugQuery,
  allProjectSlugsQuery,
} from "@/lib/sanity";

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
        images: project.coverImage?.url ? [{ url: project.coverImage.url }] : [],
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

  const groups = [
    { label: "Frontend", items: project.techStack?.frontend },
    { label: "Backend", items: project.techStack?.backend },
    { label: "Tools", items: project.techStack?.tools },
  ].filter((g) => g.items && g.items.length > 0);

  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="wrap max-w-[920px]">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg border border-line rounded-full px-4 py-2 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to work
        </Link>

        <header className="mt-10">
          {project.featured && (
            <span className="chip !text-ink !border-accent/40 mb-5">Featured</span>
          )}
          <h1 className="text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Live site <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.videoUrl && (
              <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Watch project video <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <GithubIcon /> GitHub
              </a>
            )}
          </div>
        </header>

        {project.coverImage?.url && (
          <div className="relative mt-12 w-full aspect-[16/9] rounded-[1.75rem] overflow-hidden border border-line bg-soft">
            <Image
              src={project.coverImage.url}
              alt={project.coverImage.alt || project.title}
              fill
              priority
              sizes="(min-width:960px) 920px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {groups.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
            {groups.map((g) => (
              <div key={g.label} className="card p-5">
                <div className="mono-label !text-[0.6rem] mb-3">{g.label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {(g.items || []).map((t: string) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {project.longDescription && (project.longDescription as unknown[]).length > 0 && (
          <section className="card mt-10 p-8 md:p-10 hover:!border-line">
            <h2 className="text-2xl font-semibold tracking-tight mb-5">
              About this <span className="accent-word">project</span>
            </h2>
            <div className="text-muted leading-[1.8]">
              <PortableText
                value={project.longDescription}
                components={{
                  block: {
                    normal: ({ children }) => <p className="mb-4">{children}</p>,
                    h2: ({ children }) => (
                      <h2 className="text-xl font-semibold text-fg mt-7 mb-3">{children}</h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="text-lg font-semibold text-fg mt-5 mb-2">{children}</h3>
                    ),
                  },
                  list: {
                    bullet: ({ children }) => <ul className="pl-5 mb-4 list-disc">{children}</ul>,
                  },
                  listItem: {
                    bullet: ({ children }) => <li className="mb-2">{children}</li>,
                  },
                  marks: {
                    strong: ({ children }) => <strong className="text-fg font-semibold">{children}</strong>,
                    em: ({ children }) => <em>{children}</em>,
                    link: ({ value, children }) => (
                      <a href={value?.href} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
                        {children}
                      </a>
                    ),
                  },
                }}
              />
            </div>
          </section>
        )}

        {project.images && project.images.length > 0 && (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight mb-6">
              <span className="accent-word">Gallery</span>
            </h2>
            <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
              {project.images.map(
                (img: { url?: string; alt?: string }, i: number) =>
                  img.url && (
                    <div key={i} className="relative h-56 rounded-2xl overflow-hidden border border-line bg-soft">
                      <Image
                        src={img.url}
                        alt={img.alt || `${project.title} screenshot ${i + 1}`}
                        fill
                        sizes="(min-width:960px) 300px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ),
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
