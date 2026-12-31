"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/project";

// Static content for now. Projects, categories and images come from the API later.
const categories = [
  "All",
  "Consulting",
  "Content Migration",
  "DITA-XML",
  "Information Architecture",
  "Technical Writing",
  "Template Designing",
  "Web Development",
];

/** Projects shown at first, and added by each click on "Load more". */
const PROJECTS_PER_PAGE = 9;

/** All projects, with buttons to show one category at a time. */
export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PROJECTS_PER_PAGE);

  const matchingProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);
  const visibleProjects = matchingProjects.slice(0, visibleCount);

  function selectCategory(category: string) {
    setActiveCategory(category);
    setVisibleCount(PROJECTS_PER_PAGE);
  }

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20"
    >
      <p className="font-mono text-xs tracking-[0.1em] text-blue uppercase">Our work</p>
      <h2
        id="portfolio-heading"
        className="mt-3 mb-8 font-display text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-black tracking-[-0.02em]"
      >
        Portfolio
      </h2>
      <p className="-mt-3 mb-8 max-w-[760px] text-lg text-slate-600">
        Discover how we deliver end-to-end solutions in software engineering, technical writing, DITA
        XML, and content architecture, helping businesses build smarter systems.
      </p>

      {/* The boxes overlap by 1px so they share a border. */}
      <ul aria-label="Filter projects by category" className="flex flex-wrap pt-px pl-px">
        {categories.map((category) => {
          const active = category === activeCategory;
          return (
            <li key={category} className="-mt-px -ml-px">
              <button
                type="button"
                onClick={() => selectCategory(category)}
                aria-pressed={active}
                className={`flex min-h-11 cursor-pointer items-center border border-slate-200 px-3 text-sm font-medium transition-colors sm:px-[18px] ${
                  active ? "bg-blue text-white" : "bg-white text-ink hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Tells screen readers that the list changed. */}
      <p role="status" className="sr-only">
        Showing {visibleProjects.length} of {matchingProjects.length} projects
      </p>

      <div className="mt-10 border-t-[3px] border-yellow pt-7">
        {matchingProjects.length === 0 && <p>No projects here yet.</p>}
        <ul className="grid gap-6 min-[640px]:grid-cols-2 md:gap-8 min-[1024px]:grid-cols-3">
          {visibleProjects.map((project) => (
            <li key={project.slug} className="min-w-0 border border-slate-200">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        {visibleCount < matchingProjects.length && (
          <button
            type="button"
            onClick={() => setVisibleCount(visibleCount + PROJECTS_PER_PAGE)}
            className="mx-auto mt-14 flex h-12 cursor-pointer items-center gap-2 border border-blue bg-blue px-6 text-[15px] font-semibold text-white transition-colors hover:border-ink hover:bg-ink"
          >
            Load more <span aria-hidden="true">+</span>
          </button>
        )}
      </div>
    </section>
  );
}
