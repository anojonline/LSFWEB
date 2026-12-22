import { getCollection } from 'astro:content';

export const EMAIL = 'contact@opensource.lk';
export const GITHUB = 'https://github.com/LSFLK';
export const LIVE_HOST = 'opensource.lk';

/** Adds the base path to an internal link ("/about/"). Leaves full URLs, mailto: and #anchors alone. */
export function url(href: string): string {
  if (!href.startsWith('/')) return href;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + href;
}

export const isExternal = (href: string) => /^https?:/.test(href);

/** Pages for this build. Drafts are included in "npm run dev" only. */
export async function livePages() {
  return getCollection('pages', ({ data }) => import.meta.env.DEV || !data.draft);
}

export async function sortedProducts() {
  return (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
}

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; links: NavLink[] };

/** Menu and footer. A link to a page that is still a draft disappears by itself. */
export async function navigation(): Promise<{ groups: NavGroup[]; legal: NavLink[] }> {
  const live = new Set((await livePages()).map((p) => `/${p.id}/`));
  const products = (await sortedProducts()).map((p) => ({ label: p.data.name, href: `/products/${p.id}/` }));
  const solutions = (await getCollection('solutions'))
    .sort((a, b) => a.data.order - b.data.order)
    .map((s) => ({ label: s.data.name, href: `/solutions/#${s.id}` }));
  const keep = (links: NavLink[]) => links.filter((l) => live.has(l.href));
  return {
    groups: [
      { label: 'Products', links: [...keep([{ label: 'Overview', href: '/products/' }]), ...products, ...keep([{ label: 'Releases and Support', href: '/releases/' }])] },
      { label: 'Solutions', links: [...keep([{ label: 'All solutions', href: '/solutions/' }]), ...solutions] },
      {
        label: 'Work With Us',
        links: keep([
          { label: 'Partnerships', href: '/partners/' },
          { label: 'Funders', href: '/funders/' },
          { label: 'Community', href: '/get-involved/' },
        ]),
      },
      {
        label: 'About Us',
        links: keep([
          { label: 'About LSF', href: '/about/' },
          { label: 'Founder’s Message', href: '/founders-message/' },
          { label: 'Our Team', href: '/our-team/' },
          { label: 'Governance', href: '/governance/' },
          { label: 'News and Insights', href: '/news/' },
          { label: 'Blog', href: '/blog/' },
          { label: 'Past Projects', href: '/past-projects/' },
        ]),
      },
    ],
    legal: keep([
      { label: 'Privacy', href: '/privacy/' },
      { label: 'Security', href: '/security/' },
      { label: 'Code of conduct', href: '/code-of-conduct/' },
    ]),
  };
}
