"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProjectImage } from "@/components/ProjectImage";
import { getProjectPath, projects as allProjects, type Project } from "@/data/project";

// The three newest projects. Their text is in data/project.ts.
const projects = allProjects.slice(0, 3);

/** Time from one project to the next, in milliseconds. */
const SLIDE_DELAY = 2000;
const COLUMNS = "min-[901px]:grid min-[901px]:grid-cols-2 min-[901px]:gap-14";

/** Dark section at the top of the home page: three projects, one at a time. */
export function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const paused = hovered || focused || touched;

  function showSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }

  // Move to the next project; after the last one, go back to the first.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      showSlide((current + 1) % projects.length);
    }, SLIDE_DELAY);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label="Featured projects"
      className="dark-grid border-t-[3px] border-yellow"
      // Hold the slide while the mouse is over it, it is touched, or it has keyboard focus.
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={() => setTouched(true)}
      onTouchEnd={() => setTouched(false)}
      onTouchCancel={() => setTouched(false)}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <h1 className="sr-only">Metapercept Portfolio</h1>
      <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20">
        <div
          ref={trackRef}
          onScroll={({ currentTarget: track }) =>
            setActiveIndex(Math.round(track.scrollLeft / track.clientWidth))
          }
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, index) => (
            <Slide key={project.slug} project={project} active={index === activeIndex} />
          ))}
        </div>

        <div className={`mt-6 ${COLUMNS}`}>
          <div className="flex justify-center min-[901px]:col-start-2">
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => showSlide(index)}
                aria-label={`Show project ${index + 1} of ${projects.length}`}
                aria-current={index === activeIndex}
                className="group cursor-pointer p-2.5"
              >
                <span className="block size-3 rounded-full border border-slate-400 transition-colors group-hover:border-yellow group-aria-[current=true]:border-yellow group-aria-[current=true]:bg-yellow" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Slide({ project, active }: { project: Project; active: boolean }) {
  const path = getProjectPath(project.slug);

  return (
    // Hidden slides are inert, so their buttons cannot get keyboard focus.
    <article
      inert={!active}
      className={`flex w-full shrink-0 snap-start snap-always flex-col gap-10 ${COLUMNS}`}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start gap-6 min-[901px]:gap-5">
        <p className="font-mono text-xs tracking-[0.1em] text-yellow uppercase">Featured project</p>
        <h2 className="font-display text-[clamp(30px,3.6vw,44px)] leading-[1.08] font-black tracking-[-0.03em] text-balance break-words min-[901px]:text-[clamp(24px,2.6vw,36px)]">
          {project.name}
        </h2>
        <p className="inline-flex items-center gap-2 text-sm text-slate-300">
          <span aria-hidden="true" className="size-2.5 shrink-0 bg-yellow" />
          {project.category}
        </p>
        <p className="line-clamp-4 leading-[1.75] text-slate-300">{project.description}</p>
        {/* Shown once the project has its own page. */}
        {path && (
          <Link
            href={path}
            className="group mt-2 inline-flex min-h-12 items-center gap-2 bg-yellow px-6 font-semibold text-ink transition-colors hover:bg-white min-[901px]:mt-auto"
          >
            View project
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        )}
      </div>
      <div className="relative aspect-[16/10] w-full text-slate-300">
        <ProjectImage src={project.images[0]} eager />
      </div>
    </article>
  );
}
