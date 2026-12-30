"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  MAIN_SITE,
  bookCallUrl,
  contactUrl,
  menus,
  requestDemoUrl,
  type MenuId,
} from "@/data/navigation";
import { DesktopMenu } from "@/layout/DesktopMenu";
import { LanguageSelector } from "@/layout/LanguageSelector";
import { MobileMenu } from "@/layout/MobileMenu";
import { Chevron } from "@/layout/NavAnchor";
import { outlineButtonClass, primaryButtonClass } from "@/layout/navStyles";

// Translated labels can be long, so they may wrap; English stays on one line.
const navItemClass =
  "inline-flex cursor-pointer items-center gap-0.5 px-1.5 py-3 text-[13px] font-semibold whitespace-nowrap transition-colors hover:text-blue aria-expanded:bg-slate-100 [.translated-ltr_&]:whitespace-normal min-[1100px]:px-2 min-[1100px]:text-[14px] min-[1280px]:gap-1 min-[1280px]:px-2.5 min-[1280px]:text-[15px]";

/** Same header as the main website. The links are in data/navigation.ts. */
export function Header() {
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isAnyOpen = openMenu !== null || mobileOpen;

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  // Close on Escape (returning focus to the button) or on a click outside.
  useEffect(() => {
    if (!isAnyOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      headerRef.current
        ?.querySelector<HTMLButtonElement>("[data-menu-button][aria-expanded='true']")
        ?.focus();
      closeAll();
    }
    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) closeAll();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isAnyOpen]);

  return (
    <header ref={headerRef} className="relative z-50 border-b border-border bg-white hyphens-none wrap-normal">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-5 py-3 min-[901px]:grid-cols-[auto_1fr_auto] min-[901px]:px-8 min-[1400px]:grid-cols-[1fr_auto_1fr]">
        <a href={MAIN_SITE} aria-label="Metapercept home" className="w-fit min-[901px]:min-w-[199px]">
          <Image
            src="/images/metapercept-logo.webp"
            alt=""
            width={199}
            height={45}
            loading="eager"
            className="h-[45px] w-auto object-contain object-left"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center justify-center min-[901px]:flex">
          {menus.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              data-menu-button
              aria-expanded={openMenu === id}
              aria-controls={`menu-${id}`}
              onClick={() => setOpenMenu(openMenu === id ? null : id)}
              className={navItemClass}
            >
              {label}
              <Chevron />
            </button>
          ))}
          <a href={contactUrl} className={navItemClass}>
            Contact Us
          </a>
        </nav>

        <div className="hidden items-center justify-end gap-1.5 min-[901px]:flex min-[1100px]:gap-2">
          <a href={bookCallUrl} className={`${outlineButtonClass} h-10`}>
            Book a call
          </a>
          <a href={requestDemoUrl} className={`${primaryButtonClass} h-10`}>
            Request a demo <span aria-hidden="true">→</span>
          </a>
          <LanguageSelector />
        </div>

        <div className="flex items-center gap-1 min-[901px]:hidden">
          <LanguageSelector />
          <button
            type="button"
            data-menu-button
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="min-h-11 cursor-pointer border border-ink px-4 text-sm font-semibold"
          >
            Menu
          </button>
        </div>
      </div>

      {/* Closed menus stay on the page, hidden, so that Google translates them too. */}
      {menus.map(({ id }) => (
        <DesktopMenu key={id} id={id} open={openMenu === id} onNavigate={closeAll} />
      ))}
      <MobileMenu open={mobileOpen} onNavigate={closeAll} />
    </header>
  );
}
