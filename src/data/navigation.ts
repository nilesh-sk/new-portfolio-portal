// Header and footer links. To change a link, edit this file only.
// Most pages live on the main website, so their links need the full URL.

export const MAIN_SITE = process.env.NEXT_PUBLIC_API_BASE_URL_MAIN_WEBSITE ?? "https://metapercept.com";

export type NavLink = {
  label: string;
  href: string;
  /** Indented link with a yellow bar, shown under the link above it. */
  sub?: boolean;
};

export type NavColumn = {
  title: string;
  href: string;
  /** Tailwind class for the small colored square. */
  squareClass?: string;
  links: NavLink[];
};

export type MenuId = "solutions" | "services" | "about";

/** Header items that open a menu. */
export const menus: { id: MenuId; label: string }[] = [
  { id: "solutions", label: "Solutions" },
  { id: "services", label: "Services" },
  { id: "about", label: "About Us" },
];

const site = (path: string) => `${MAIN_SITE}${path}`;

export const solutionsColumns: NavColumn[] = [
  {
    title: "Implementation",
    href: site("/solutions/implementation/"),
    squareClass: "bg-red",
    links: [
      { label: "TechPub", href: site("/solutions/technicalpublication/") },
      { label: "CCMS Implementation", href: site("/solutions/ccms-implementation/") },
      { label: "Knowledge Base", href: site("/solutions/knowledge-management-system/") },
    ],
  },
  {
    title: "Migration",
    href: site("/solutions/migration/"),
    squareClass: "bg-green",
    links: [{ label: "DocMigrate", href: site("/solutions/migration/docmigrate/") }],
  },
  {
    title: "Management",
    href: site("/solutions/management/"),
    squareClass: "bg-blue",
    links: [
      { label: "DocManager", href: site("/solutions/management/docmanager/") },
      { label: "Managed CCMS", href: site("/solutions/management/ccms/") },
      { label: "CMS · Strapi, Content Fusion", href: site("/solutions/management/cms/") },
    ],
  },
  {
    title: "Editor",
    href: site("/solutions/editor/"),
    squareClass: "bg-orange",
    links: [
      { label: "DocEditor", href: site("/solutions/editor/doceditor/") },
      { label: "Oxygen XML", href: site("/solutions/editor/oxygen-xml/") },
      { label: "Altova", href: site("/solutions/editor/altova/") },
    ],
  },
  {
    title: "Publishing",
    href: site("/solutions/publishing/"),
    squareClass: "bg-yellow",
    links: [
      { label: "DocPublisher", href: site("/solutions/publishing/docpublisher/") },
      { label: "Other Publishing Platforms", href: site("/solutions/publishing/others/") },
    ],
  },
  {
    title: "Delivery",
    href: site("/solutions/delivery/"),
    squareClass: "bg-grey",
    links: [
      { label: "Infinity Sites", href: site("/solutions/delivery/infinity-sites/") },
      { label: "Adobe Experience Manager", href: site("/solutions/delivery/aem/") },
    ],
  },
];

export const servicesColumns: NavColumn[] = [
  {
    title: "Technical Communication",
    href: site("/services/technicalwriting/"),
    links: [
      { label: "Structured Authoring", href: site("/services/technicalwriting/structured-authoring/") },
      { label: "Doc-As-Code and DocOps", href: site("/services/technicalwriting/docs-as-code/") },
      { label: "AI Enablement", href: site("/services/technicalwriting/ai-enablement/") },
      { label: "DITA", href: site("/services/technicalwriting/dita-implementation/"), sub: true },
      { label: "iiRDS", href: site("/services/technicalwriting/iirds/"), sub: true },
      { label: "Knowledge Graph", href: site("/services/technicalwriting/knowledge-graph/"), sub: true },
      { label: "Semantic Enrichment", href: site("/services/technicalwriting/content-enrichment/"), sub: true },
      { label: "Information Architecture", href: site("/services/technicalwriting/informationarchitecture/") },
      { label: "Managed Content", href: site("/services/technicalwriting/managed-content/") },
    ],
  },
  {
    title: "Custom Engineering",
    href: site("/services/softwaredevelopment/"),
    links: [
      { label: "DITA-OT", href: site("/services/softwaredevelopment/dita-ot/") },
      { label: "Custom CMS", href: site("/services/softwaredevelopment/custom-cms/") },
      { label: "Custom Plugins", href: site("/services/softwaredevelopment/webdevelopment/") },
    ],
  },
  { title: "Professional Training", href: site("/services/professional-training/"), links: [] },
  { title: "Staff Augmentation", href: site("/services/staff-augmentation/"), links: [] },
];

export const aboutLinks: NavLink[] = [
  { label: "About Metapercept", href: site("/aboutus/") },
  { label: "Our Team", href: site("/aboutus/team/") },
  { label: "Partners", href: site("/aboutus/partners/") },
  { label: "Careers", href: "https://careers.metapercept.com/" },
  { label: "Portfolio", href: "/" },
  { label: "Blog", href: "https://blog.metapercept.com/" },
];

export const allSolutionsUrl = site("/solutions/");
export const allServicesUrl = site("/services/");
export const contactUrl = site("/contact/");
export const bookCallUrl = site("/contact/?type=call");
export const requestDemoUrl = site("/contact/?type=demo");

/* ---------- Footer ---------- */

export const footerColumns: { title: string; href: string; links: NavLink[] }[] = [
  {
    title: "Solutions",
    href: allSolutionsUrl,
    links: solutionsColumns.map(({ title, href }) => ({ label: title, href })),
  },
  {
    title: "Services",
    href: allServicesUrl,
    links: [
      { label: "Technical Communication", href: site("/services/technicalwriting/") },
      { label: "AI Enablement", href: site("/services/technicalwriting/ai-enablement/") },
      { label: "Custom Engineering", href: site("/services/softwaredevelopment/") },
      { label: "Professional Training", href: site("/services/professional-training/") },
      { label: "Staff Augmentation", href: site("/services/staff-augmentation/") },
    ],
  },
  {
    title: "About Us",
    href: site("/aboutus/"),
    links: [
      { label: "Our Team", href: site("/aboutus/team/") },
      { label: "Partners", href: site("/aboutus/partners/") },
      { label: "Careers", href: "https://careers.metapercept.com/" },
      { label: "Portfolio", href: "/" },
      { label: "Blog", href: "https://blog.metapercept.com/" },
      { label: "Terminology", href: site("/aboutus/terminologies/") },
    ],
  },
];

export const trademarkUrl = site("/trademark/");

export const legalLinks: NavLink[] = [
  { label: "Privacy", href: site("/privacy-policy/") },
  { label: "Cookies", href: site("/cookie-policy/") },
  { label: "GDPR", href: site("/gdpr/") },
  { label: "Terms", href: site("/termsandconditions/") },
  { label: "Sitemap", href: site("/sitemap/") },
];

export type LogoLink = {
  name: string;
  src: string;
  width: number;
  height: number;
  href?: string;
};

export const accreditationLogos: LogoLink[] = [
  { name: "NASSCOM Certified Member", src: "/images/nasscom-logo-sm.webp", width: 420, height: 200 },
  {
    name: "NVIDIA Inception Program",
    src: "/images/nvidia-logo-sm.webp",
    width: 420,
    height: 200,
    href: "https://www.nvidia.com/en-us/startups/",
  },
  { name: "ESC", src: "/images/esc-logo-sm.webp", width: 151, height: 168, href: "https://escindia.in/" },
  { name: "ISO 27001 Certified", src: "/images/iso-27001-logo-sm.webp", width: 168, height: 168 },
  { name: "ISO 9001:2015 Certified", src: "/images/iso-9001-logo-sm.webp", width: 170, height: 168 },
  { name: "AHK", src: "/images/igcc-logo-sm.webp", width: 363, height: 168, href: "https://indien.ahk.de/en" },
];

export const socialLogos: LogoLink[] = [
  {
    name: "Facebook",
    src: "/images/social-facebook.webp",
    width: 96,
    height: 96,
    href: "https://www.facebook.com/metapercepttechservices/",
  },
  { name: "X", src: "/images/social-x.webp", width: 96, height: 96, href: "https://x.com/MetaPercept" },
  {
    name: "LinkedIn",
    src: "/images/social-linkedin.webp",
    width: 96,
    height: 96,
    href: "https://www.linkedin.com/company/metapercept-technology-services-llp/",
  },
  {
    name: "Blogspot",
    src: "/images/social-blogger.webp",
    width: 96,
    height: 96,
    href: "https://blog.metapercept.com/",
  },
];
