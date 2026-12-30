import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  MAIN_SITE,
  accreditationLogos,
  contactUrl,
  footerColumns,
  legalLinks,
  socialLogos,
  trademarkUrl,
  type LogoLink,
  type NavLink,
} from "@/data/navigation";

const linkClass = "transition-colors hover:text-blue";
const headingClass = "text-sm leading-[1.4] font-bold text-ink";

const phoneNumbers = [
  { country: "India", numbers: ["+91-742-096-5726", "+91-20-2995-3731"] },
  { country: "USA", numbers: ["+1-857-867-4230"] },
];

/* ---------- Small pieces ---------- */

/** Portfolio pages use next/link. Links outside the main website open in a new tab. */
function FooterLink({ link }: { link: NavLink }) {
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={linkClass}>
        {link.label}
      </Link>
    );
  }
  const newTab = link.href.startsWith(MAIN_SITE)
    ? undefined
    : { target: "_blank", rel: "noopener noreferrer" };
  return (
    <a href={link.href} className={linkClass} {...newTab}>
      {link.label}
    </a>
  );
}

function LogoGroup({
  title,
  logos,
  gridClass,
  logoClass = "",
}: {
  title: string;
  logos: LogoLink[];
  gridClass: string;
  logoClass?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className={headingClass}>{title}</h2>
      <ul className={`grid items-center justify-start ${gridClass}`}>
        {logos.map(({ name, src, width, height, href }) => {
          const image = (
            <Image
              src={src}
              alt={name}
              width={width}
              height={height}
              className={`h-9 max-w-none object-contain ${logoClass || "w-auto"}`}
            />
          );
          return (
            <li key={name}>
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="block w-fit">
                  {image}
                </a>
              ) : (
                image
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FooterColumn({
  title,
  href,
  children,
}: {
  title: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label={`Footer: ${title}`} className="flex min-w-0 flex-col gap-2.5">
      <h2 className={headingClass}>
        <a href={href} className="text-[#475569]">
          {title}
        </a>
      </h2>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </nav>
  );
}

/* ---------- Footer ---------- */

export function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-yellow bg-white leading-normal text-[#475569]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-5 pt-[72px] pb-8 min-[901px]:px-8">
        <div className="flex flex-col gap-6">
          <div className="grid gap-12 min-[1240px]:grid-cols-[1fr_1.72fr]">
            {/* Logo and intro */}
            <div className="flex max-w-[460px] min-w-0 flex-col gap-[18px]">
              <a href={MAIN_SITE} aria-label="Metapercept home" className="w-fit">
                <Image
                  src="/images/metapercept-logo.webp"
                  alt=""
                  width={199}
                  height={45}
                  className="h-[45px] w-auto"
                />
              </a>
              <p className="leading-[1.6]">
                Technical documentation consulting, DITA-XML implementation and content
                products, from migration to delivery. Over a decade of expertise in
                enterprise information solutions.
              </p>
            </div>

            {/* Link columns */}
            <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-7 gap-y-6 text-[14px] min-[724px]:grid-cols-4">
              {footerColumns.map((column) => (
                <FooterColumn key={column.title} title={column.title} href={column.href}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </FooterColumn>
              ))}

              <FooterColumn title="Contact Us" href={contactUrl}>
                <li>
                  <p className="font-bold text-ink">Email</p>
                  <a href="mailto:info@metapercept.com" className={linkClass}>
                    info@metapercept.com
                  </a>
                </li>
                <li>
                  <p className="font-bold text-ink">Phone</p>
                  {phoneNumbers.map(({ country, numbers }) => (
                    <div key={country} className="mt-1 flex flex-col gap-1.5 not-first-of-type:mt-2">
                      <span>{country}:</span>
                      {numbers.map((number) => (
                        <a
                          key={number}
                          href={`tel:${number.replaceAll("-", "")}`}
                          className={`inline-flex min-h-6 w-fit items-center ${linkClass}`}
                        >
                          {number}
                        </a>
                      ))}
                    </div>
                  ))}
                </li>
              </FooterColumn>
            </div>
          </div>

          {/* Accreditations, social links, offices */}
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-6">
            <LogoGroup
              title="Accreditations"
              logos={accreditationLogos}
              gridClass="grid-cols-[repeat(2,auto)] gap-x-3 gap-y-4 min-[370px]:grid-cols-[repeat(3,auto)] min-[530px]:grid-cols-[repeat(6,auto)]"
            />
            <LogoGroup
              title="Social Links"
              logos={socialLogos}
              gridClass="grid-cols-[repeat(4,auto)] gap-2"
              logoClass="w-9"
            />
            {/* On desktop: as wide as the Contact Us column, so the two line up. */}
            <div className="text-[14px] min-[1240px]:w-[calc((100%-48px)*1.72/2.72/4-21px)]">
              <h2 className={`mb-2.5 ${headingClass}`}>Offices</h2>
              <ul className="list-disc pl-3.5 whitespace-nowrap">
                <li>Pune, India</li>
                <li>Newark, Delaware, USA</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright and legal links */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-[22px] text-[13px] leading-[1.4] min-[601px]:flex-row min-[601px]:flex-wrap min-[601px]:items-center">
          <p>
            Copyright © 2026-2027. All Rights Reserved.{" "}
            <a href={trademarkUrl} className={linkClass}>
              Metapercept
            </a>
            .
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
