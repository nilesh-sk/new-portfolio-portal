import Link from "next/link";
import type { ReactNode } from "react";

/** Portfolio pages use next/link; links to other Metapercept sites use a normal <a>. */
export function NavAnchor({
  href,
  className,
  onClick,
  children,
}: {
  href: string;
  className: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const Anchor = href.startsWith("/") ? Link : "a";
  return (
    <Anchor href={href} className={className} onClick={onClick}>
      {children}
    </Anchor>
  );
}

/** Small triangle next to a menu name. */
export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 10 10"
      className={`size-2 shrink-0 ${className}`}
      fill="currentColor"
    >
      <path d="M0 2h10L5 8z" />
    </svg>
  );
}
