"use client";

import { useEffect, useState } from "react";
import { ProjectImage } from "@/components/ProjectImage";

/** Time each image is shown before the next one, in milliseconds. */
const SLIDE_DELAY = 2000;

/** Slider with the images of one project. */
export function ProjectGallery({ name, images }: { name: string; images: string[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Start sliding once the first image is on screen.
  const [ready, setReady] = useState(false);

  // Move to the next image; after the last one, go back to the first.
  useEffect(() => {
    if (!ready || paused || images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => setActiveIndex((activeIndex + 1) % images.length),
      SLIDE_DELAY,
    );
    return () => clearTimeout(timer);
  }, [activeIndex, images.length, paused, ready]);

  return (
    <div
      // Hold the image while the mouse is over it.
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <div
              key={image}
              aria-hidden={index !== activeIndex}
              className="relative aspect-[16/10] w-full shrink-0 text-slate-300"
            >
              <ProjectImage
                src={image}
                alt={`${name} screenshot ${index + 1} of ${images.length}`}
                eager
                onLoad={index === 0 ? () => setReady(true) : undefined}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
