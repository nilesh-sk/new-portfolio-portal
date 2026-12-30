// Class names shared by the desktop and mobile menus.

const buttonClass =
  "inline-flex items-center justify-center gap-1 border px-2 text-[12px] leading-none text-center font-semibold whitespace-nowrap transition-colors [.translated-ltr_&]:whitespace-normal min-[1100px]:gap-1.5 min-[1100px]:px-2.5 min-[1100px]:text-[13px] min-[1280px]:gap-2 min-[1280px]:px-3.5 min-[1280px]:text-sm";
export const outlineButtonClass = `${buttonClass} border-ink text-ink hover:bg-ink hover:text-white`;
export const primaryButtonClass = `${buttonClass} border-blue bg-blue text-white hover:border-ink hover:bg-ink`;

export const menuLinkClass =
  "block min-w-0 py-1 text-[15px] leading-snug font-medium text-[#334155] transition-colors duration-200 hover:text-blue xl:text-[17px] xl:leading-normal";
export const subLinkClass =
  "block border-l-2 border-[#f0b232] py-0.5 pl-3.5 text-sm leading-normal font-medium text-[#64748b] transition-colors duration-200 hover:text-blue";
export const columnHeadingClass =
  "font-mono text-[13px] leading-tight tracking-[0.08em] text-[#334155] uppercase transition-colors duration-200";
