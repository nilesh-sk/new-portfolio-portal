import type { ReactNode } from "react";
import {
  aboutLinks,
  allServicesUrl,
  allSolutionsUrl,
  servicesColumns,
  solutionsColumns,
  type MenuId,
  type NavColumn,
} from "@/data/navigation";
import { NavAnchor } from "@/layout/NavAnchor";
import { columnHeadingClass, menuLinkClass, subLinkClass } from "@/layout/navStyles";

type MenuProps = { onNavigate: () => void };

/** White full-width panel that floats under the header. */
function Panel({ id, open, children }: { id: MenuId; open: boolean; children: ReactNode }) {
  return (
    <div
      id={`menu-${id}`}
      hidden={!open}
      className="absolute inset-x-0 top-full z-50 hidden border-b border-border bg-white shadow-lg min-[901px]:block"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-5 lg:px-6">{children}</div>
    </div>
  );
}

function ColumnTitle({ column }: { column: NavColumn }) {
  return (
    <>
      {column.squareClass && (
        <span aria-hidden="true" className={`size-2.5 shrink-0 ${column.squareClass}`} />
      )}
      <span>{column.title}</span>
    </>
  );
}

function Column({
  column,
  className,
  onNavigate,
}: MenuProps & { column: NavColumn; className: string }) {
  const boxClass = `min-w-0 border-l border-border first:border-l-0 ${className}`;

  // Without links below it, the whole column is one link.
  if (column.links.length === 0) {
    return (
      <NavAnchor href={column.href} className={`block hover:bg-[#eef0f3] ${boxClass}`} onClick={onNavigate}>
        <span className={`flex items-center gap-2 ${columnHeadingClass}`}>
          <ColumnTitle column={column} />
        </span>
      </NavAnchor>
    );
  }

  return (
    <div className={boxClass}>
      <NavAnchor
        href={column.href}
        className={`mb-3 flex w-fit items-center gap-2 hover:text-blue ${columnHeadingClass}`}
        onClick={onNavigate}
      >
        <ColumnTitle column={column} />
      </NavAnchor>
      <ul>
        {column.links.map((link) => (
          <li key={link.label} className={link.sub ? "my-1" : undefined}>
            <NavAnchor
              href={link.href}
              className={link.sub ? subLinkClass : menuLinkClass}
              onClick={onNavigate}
            >
              {link.label}
            </NavAnchor>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AllLink({ href, label, onNavigate }: MenuProps & { href: string; label: string }) {
  return (
    <div className="flex justify-end border-t border-border px-5 py-4 text-[0.95rem]">
      <NavAnchor
        href={href}
        className="font-semibold text-blue transition-colors duration-200 hover:text-ink"
        onClick={onNavigate}
      >
        {label} →
      </NavAnchor>
    </div>
  );
}

/** The large menu that opens under Solutions, Services or About Us. */
export function DesktopMenu({ id, open, onNavigate }: MenuProps & { id: MenuId; open: boolean }) {
  if (id === "solutions") {
    return (
      <Panel id={id} open={open}>
        <div className="grid grid-cols-3 xl:grid-cols-6">
          {solutionsColumns.map((column) => (
            <Column
              key={column.title}
              column={column}
              className="px-3 py-5 xl:px-5 xl:py-6"
              onNavigate={onNavigate}
            />
          ))}
        </div>
        <AllLink href={allSolutionsUrl} label="All solutions" onNavigate={onNavigate} />
      </Panel>
    );
  }

  if (id === "services") {
    return (
      <Panel id={id} open={open}>
        <div className="grid grid-cols-4">
          {servicesColumns.map((column) => (
            <Column key={column.title} column={column} className="px-5 py-6" onNavigate={onNavigate} />
          ))}
        </div>
        <AllLink href={allServicesUrl} label="All services" onNavigate={onNavigate} />
      </Panel>
    );
  }

  return (
    <Panel id={id} open={open}>
      <div className="grid grid-cols-3 border-l border-border xl:grid-cols-6">
        {aboutLinks.map((link, index) => (
          <NavAnchor
            key={link.label}
            href={link.href}
            className={`block min-w-0 border-r border-border px-3 py-5 text-base leading-normal transition-colors duration-200 hover:text-ink xl:px-5 xl:py-6 xl:text-[17px] ${
              index === 0 ? "font-semibold text-blue" : "font-medium text-ink"
            }`}
            onClick={onNavigate}
          >
            {link.label}
            {index === 0 && <span aria-hidden="true"> →</span>}
          </NavAnchor>
        ))}
      </div>
    </Panel>
  );
}
