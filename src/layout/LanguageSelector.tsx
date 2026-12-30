"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/layout/LanguageProvider";
import { Chevron } from "@/layout/NavAnchor";
import { LANGUAGES, getLanguage } from "@/lib/i18n/languages";

/** Language button in the header. Google Translate does the translating. */
export function LanguageSelector() {
  const { lang, setLanguage } = useLanguage();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const current = getLanguage(lang);

  // Close on Escape (returning focus to the button) or on a click outside.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      rootRef.current?.querySelector("button")?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="notranslate relative shrink-0" translate="no">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className="inline-flex h-10 cursor-pointer items-center gap-1.5 px-2.5 text-[15px] font-semibold transition-colors hover:text-blue aria-expanded:bg-slate-100"
      >
        <span className="sr-only">Language: {current.label}, </span>
        <span aria-hidden="true" className="leading-none">
          {current.flag}
        </span>
        <span className="text-[13px] tracking-[0.04em]">{current.short}</span>
        <Chevron className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <ul
        id={listId}
        aria-label="Select language"
        hidden={!open}
        className="absolute top-[calc(100%+4px)] right-0 z-[60] min-w-[10.5rem] border border-border bg-white"
      >
        {LANGUAGES.map((option) => (
          <li key={option.code}>
            <button
              type="button"
              aria-current={option.code === lang ? "true" : undefined}
              onClick={() => {
                setLanguage(option.code);
                setOpen(false);
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-slate-50 hover:text-blue aria-[current=true]:bg-slate-50 aria-[current=true]:text-blue"
            >
              <span aria-hidden="true" className="text-[15px] leading-none">
                {option.flag}
              </span>
              <span className="flex-1">{option.label}</span>
              <span className="text-xs tracking-[0.04em] text-[#64748b]">{option.short}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
