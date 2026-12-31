import Link from "next/link";
import { ProjectImage } from "@/components/ProjectImage";
import { getProjectPath, type Project } from "@/data/project";

/** Project box, used on the home page and below each project. */
export function ProjectCard({ project }: { project: Project }) {
  const path = getProjectPath(project.slug);

  return (
    <article className="group relative flex h-full flex-col p-5 transition-colors hover:bg-slate-50 md:p-6">
      {/* Blue line that grows along the top of the card. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-blue transition-transform duration-300 group-hover:scale-x-100 group-has-focus-visible:scale-x-100"
      />
      <div className="border border-ink/10 bg-stage p-4 text-ink-muted">
        <div className="relative aspect-[16/10]">
          <ProjectImage src={project.images[0]} />
        </div>
      </div>
      <p className="mt-5 inline-flex items-center gap-2 text-sm text-slate-600">
        <span aria-hidden="true" className="size-2.5 shrink-0 bg-yellow" />
        {project.category}
      </p>
      <h3 className="mt-3 font-display text-[22px] leading-snug font-bold tracking-[-0.01em] break-words transition-colors group-hover:text-blue">
        {/* The link covers the whole card, so the card is clickable anywhere. */}
        {path ? (
          <Link href={path} className="after:absolute after:inset-0">
            {project.name}
          </Link>
        ) : (
          project.name
        )}
      </h3>
      {project.description && (
        <p className="mt-3 line-clamp-3 text-[15px] text-slate-600">{project.description}</p>
      )}
    </article>
  );
}