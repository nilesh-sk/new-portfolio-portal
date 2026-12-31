import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectGallery } from "@/components/ProjectGallery";
import { getProjectPath, projects, projectsWithPage } from "@/data/project";

type Props = PageProps<"/portfolio-single-fullwidth/[slug]">;

// Every project page is built ahead of time, so there is nothing to stream.
export const instant = false;

const RELATED_COUNT = 3;

export function generateStaticParams() {
  return projectsWithPage.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsWithPage.find((item) => item.slug === slug);
  if (!project?.description) return {};
  return {
    title: `${project.name} | Metapercept Portfolio`,
    // Search engines show about 155 characters, so cut there, at the end of a word.
    description: project.description.replace(/^(.{0,155})\s.*$/, "$1…"),
  };
}

/** Page of one project. */
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projectsWithPage.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projectsWithPage[index];
  const previous = projectsWithPage[index - 1];
  const next = projectsWithPage[index + 1];

  // Projects from the same category first, then the newest others.
  const others = projects.filter((item) => item.slug !== slug);
  const related = [
    ...others.filter((item) => item.category === project.category),
    ...others.filter((item) => item.category !== project.category),
  ].slice(0, RELATED_COUNT);

  return (
    <>
      <section className="dark-grid border-t-[3px] border-yellow">
        <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14">
          <Link
            href="/#portfolio"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-yellow"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>

          {/* Small screens: title, images, text. Large screens: images on the right. */}
          <div className="mt-6 grid gap-8 min-[901px]:grid-cols-2 min-[901px]:grid-rows-[auto_1fr] min-[901px]:gap-x-14 min-[901px]:gap-y-6">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-sm text-slate-300">
                <span aria-hidden="true" className="size-2.5 shrink-0 bg-yellow" />
                {project.category}
              </p>
              <h1 className="mt-4 font-display text-[clamp(36px,4.4vw,56px)] leading-[1.04] font-black tracking-[-0.03em] break-words">
                {project.name}
              </h1>
            </div>

            <div className="min-w-0 min-[901px]:col-start-2 min-[901px]:row-span-2 min-[901px]:row-start-1">
              <ProjectGallery name={project.name} images={project.images} />
            </div>

            <div className="min-w-0">
              <h2 className="sr-only">Overview</h2>
              <p className="text-base leading-[1.75] text-slate-300 md:text-lg">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="related-heading"
        className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20"
      >
        <p className="font-mono text-xs tracking-[0.1em] text-blue uppercase">Keep exploring</p>
        <h2
          id="related-heading"
          className="mt-3 mb-8 font-display text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-black tracking-[-0.02em]"
        >
          More projects
        </h2>
        <ul className="grid gap-6 border-t-[3px] border-yellow pt-7 min-[640px]:grid-cols-2 md:gap-8 min-[1024px]:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug} className="min-w-0 border border-slate-200">
              <ProjectCard project={item} />
            </li>
          ))}
        </ul>

        {(previous || next) && (
          <nav
            aria-label="Previous and next project"
            className="mt-14 flex flex-wrap justify-between gap-4 border-t border-border pt-6 font-semibold text-blue"
          >
            {previous && (
              <Link href={getProjectPath(previous.slug) ?? "/"} className="hover:underline">
                <span aria-hidden="true">←</span> Previous: {previous.name}
              </Link>
            )}
            {next && (
              <Link href={getProjectPath(next.slug) ?? "/"} className="ml-auto hover:underline">
                Next: {next.name} <span aria-hidden="true">→</span>
              </Link>
            )}
          </nav>
        )}
      </section>
    </>
  );
}