"use client";

import Image from "next/image";
import { useState } from "react";

type ProjectImageProps = {
  /** Path on the backend, e.g. "/uploads/mitel.png". */
  src?: string;
  /** Leave empty when the project name is already next to the image. */
  alt?: string;
  /** Load right away instead of when scrolled into view. */
  eager?: boolean;
  onLoad?: () => void;
};

/** Project screenshot from the backend. Fills its parent, which must be `relative`. */
export function ProjectImage({ src, alt = "", eager = false, onLoad }: ProjectImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || src === failedSrc) {
    return (
      <span className="absolute inset-0 flex items-center justify-center text-sm">
        Image not available
      </span>
    );
  }

  return (
    <Image
      src={`${process.env.NEXT_PUBLIC_API_BASE_URL_PORTFOLIO_ADMIN}${src}`}
      alt={alt}
      fill
      // Loaded by the browser: Node.js refuses the backend's certificate.
      unoptimized
      loading={eager ? "eager" : "lazy"}
      onLoad={onLoad}
      onError={() => setFailedSrc(src)}
      className="object-contain"
    />
  );
}
