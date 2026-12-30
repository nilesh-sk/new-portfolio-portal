// Same Strapi calls as the old portfolio (HomeSection1.jsx, RecentPortfolio.jsx
// and ProjectDetails.jsx). Call them from client components, as it did: the API's
// certificate chain is incomplete, so Node.js refuses it but browsers accept it.
// The static layout does not use them yet.

const API_LINK = process.env.NEXT_PUBLIC_API_BASE_URL_PORTFOLIO_ADMIN;

type Relation<T> = { data: { id: number; attributes: T } | null };

export type Category = {
  id: number;
  attributes: { Title: string; Slug: string };
};

export type Project = {
  id: number;
  attributes: {
    Title: string;
    Slug: string;
    Description?: string | null;
    createdAt: string;
    Image?: { data: { id: number; attributes: { url: string } }[] | null };
    Category?: Relation<Category["attributes"]>;
    meta_info?: Relation<{
      Meta_Title?: string | null;
      Meta_Description?: string | null;
      Keywords?: string | null;
      Canonical_URL?: string | null;
      Robots_Tag?: string | null;
      Author_Meta_Tag?: string | null;
      Publisher_Meta_Tag?: string | null;
    }>;
  };
};

async function fetchList<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  const response = await fetch(`${API_LINK}/api/${path}`, { signal });
  if (!response.ok) throw new Error(`Portfolio API responded with ${response.status}`);
  const { data } = await response.json();
  return data ?? [];
}

/** Projects, newest first. "Latest Portfolio" shows the first three. */
export function getProjects(signal?: AbortSignal) {
  return fetchList<Project>("product-names?sort[0]=createdAt:desc&populate=*", signal);
}

/** Categories for the filter buttons. */
export function getCategories(signal?: AbortSignal) {
  return fetchList<Category>("categories?populate=*", signal);
}

/** One project, or null when the slug does not exist. */
export async function getProject(slug: string, signal?: AbortSignal) {
  const projects = await fetchList<Project>(
    `product-names?publicationState=preview&filters[Slug][$eq]=${encodeURIComponent(slug)}&populate=*`,
    signal,
  );
  return projects[0] ?? null;
}

/** Full URLs of a project's images. Empty when it has none. */
export function getImageUrls(project: Project) {
  return (project.attributes.Image?.data ?? []).map(({ attributes }) => `${API_LINK}${attributes.url}`);
}
