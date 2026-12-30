"use client";

import { useState } from "react";
import {
  aboutLinks,
  bookCallUrl,
  contactUrl,
  menus,
  requestDemoUrl,
  servicesColumns,
  solutionsColumns,
  type MenuId,
  type NavLink,
} from "@/data/navigation";
import { Chevron, NavAnchor } from "@/layout/NavAnchor";
import {
  columnHeadingClass,
  menuLinkClass,
  outlineButtonClass,
  primaryButtonClass,
  subLinkClass,
} from "@/layout/navStyles";

const groups: Record<MenuId, { title?: string; href?: string; links: NavLink[] }[]> = {
  solutions: solutionsColumns,
  services: servicesColumns,
  about: [{ links: aboutLinks }],
};

/** Menu for small screens, opened with the "Menu" button. */
export function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  const [expanded, setExpanded] = useState<MenuId | null>(null);

  return (
    <nav
      id="mobile-nav"
      hidden={!open}
      aria-label="Mobile"
      className="max-h-[80vh] overflow-x-hidden overflow-y-auto border-t border-border bg-white px-4 py-2 min-[901px]:hidden"
    >
      {menus.map(({ id, label }) => {
        const isOpen = expanded === id;
        return (
          <div key={id} className="border-b border-border">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`mobile-${id}`}
              onClick={() => setExpanded(isOpen ? null : id)}
              className="flex w-full cursor-pointer items-center justify-between py-3 text-left text-[15px] font-semibold hover:text-blue aria-expanded:bg-slate-100"
            >
              {label}
              <Chevron />
            </button>
            <div id={`mobile-${id}`} hidden={!isOpen} className="pb-2 pl-3">
              {groups[id].map((group, index) => (
                <div key={group.title ?? index} className="mb-2">
                  {group.title && group.href && (
                    <NavAnchor
                      href={group.href}
                      className={`mt-2 mb-1 block leading-[1.6]! hover:text-blue ${columnHeadingClass}`}
                      onClick={onNavigate}
                    >
                      {group.title}
                    </NavAnchor>
                  )}
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.label} className={link.sub ? "my-1 ml-2" : undefined}>
                        <NavAnchor
                          href={link.href}
                          className={link.sub ? subLinkClass : `${menuLinkClass} py-1.5!`}
                          onClick={onNavigate}
                        >
                          {link.label}
                        </NavAnchor>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      <a href={contactUrl} className="block py-3 text-[15px] font-semibold hover:text-blue">
        Contact Us
      </a>

      <div className="flex flex-col gap-2 border-t border-border py-4">
        <a href={bookCallUrl} className={`${outlineButtonClass} min-h-11`}>
          Book a call
        </a>
        <a href={requestDemoUrl} className={`${primaryButtonClass} min-h-11`}>
          Request a demo →
        </a>
      </div>
    </nav>
  );
}
