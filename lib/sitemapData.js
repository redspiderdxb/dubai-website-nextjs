import {
  fetchAllBlogPosts,
  fetchAllGalleries,
  fetchAllPages,
  fetchAllProducts,
  fetchAllServices,
} from "./api";
import { PRODUCTION_HOSTS } from "./seo";
import { isListedBlogPost } from "./blogListing";

/* lastmod for static pages = date of the last git commit that changed the page's source file
   (committer date, YYYY-MM-DD). These pages have no CMS record, so no CMS updated_at exists.
   Update the date when the page file changes. */
export const SITEMAP_STATIC_PAGES = [
  { label: "Home", href: "/", lastmod: "2026-12-30" },
  { label: "About Us", href: "/about-us/", lastmod: "2026-09-03" },
  { label: "Our Portfolio", href: "/our-portfolio/", lastmod: "2026-12-24" },
  { label: "Contact Us", href: "/contact-us/", lastmod: "2026-12-01" },
  { label: "Blog", href: "/blog/", lastmod: "2026-12-30" },
  { label: "Services", href: "/service/", lastmod: "2026-08-30" },
  { label: "FAQs", href: "/faqs/", lastmod: "2026-09-03" },
  { label: "Privacy Policy", href: "/privacy-policy/", lastmod: "2026-11-05" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/", lastmod: "2026-11-24" },
  { label: "Cookie Policy", href: "/cookie-policy/", lastmod: "2026-11-24" },
  { label: "Refund & Project Freeze Policy", href: "/refund-project-freeze-policy/", lastmod: "2026-12-05" },
  { label: "Sitemap", href: "/sitemap/", lastmod: "2026-08-31" },
];

function toInternalLink(item, buildHref) {
  if (!item?.slug) {
    return null;
  }

  return {
    label: item.name || item.title || item.slug,
    href: buildHref(item.slug),
    external: false,
  };
}

function isRedSpiderHostname(hostname) {
  return PRODUCTION_HOSTS.has(String(hostname || "").toLowerCase());
}

function toPortfolioLink(gallery) {
  const url = String(gallery?.project_url || "").trim();

  if (!url) {
    return null;
  }

  try {
    const parsed = new URL(url);

    return {
      label: gallery.name || gallery.slug || url,
      href: parsed.toString(),
      external: !isRedSpiderHostname(parsed.hostname),
    };
  } catch {
    return null;
  }
}

function cmsPageToLink(page) {
  const slug = String(page?.slug || "").trim();

  if (!slug) {
    return null;
  }

  const knownRoutes = {
    home: "/",
    about: "/about-us/",
    "about-us": "/about-us/",
    contact: "/contact-us/",
    "contact-us": "/contact-us/",
    portfolio: "/our-portfolio/",
    "our-portfolio": "/our-portfolio/",
    blog: "/blog/",
    faqs: "/faqs/",
    faq: "/faqs/",
    sitemap: "/sitemap/",
    services: "/service/",
    service: "/service/",
  };

  const normalized = slug.toLowerCase();
  const href = knownRoutes[normalized] || `/${encodeURIComponent(slug)}/`;

  return {
    label: page.title || page.name || slug,
    href,
    external: false,
  };
}

async function safeFetch(fetcher, label) {
  try {
    return await fetcher();
  } catch (error) {
    console.error(`Sitemap fetch failed (${label}):`, error);

    return [];
  }
}

export async function fetchSitemapLinkGroups() {
  const [
    servicesResult,
    productsResult,
    blogsResult,
    galleriesResult,
    pagesResult,
  ] = await Promise.all([
    safeFetch(() => fetchAllServices(), "services"),
    safeFetch(() => fetchAllProducts(), "products"),
    safeFetch(() => fetchAllBlogPosts(), "blogs"),
    safeFetch(() => fetchAllGalleries(), "galleries"),
    safeFetch(() => fetchAllPages(), "pages"),
  ]);

  const services = Array.isArray(servicesResult) ? servicesResult : [];
  const products = Array.isArray(productsResult) ? productsResult : [];
  const blogs = Array.isArray(blogsResult)
    ? blogsResult.filter(isListedBlogPost)
    : [];
  const galleries = Array.isArray(galleriesResult) ? galleriesResult : [];
  const cmsPages = Array.isArray(pagesResult) ? pagesResult : [];

  const cmsPageLinks = cmsPages
    .map(cmsPageToLink)
    .filter(Boolean)
    .filter(
      (link) =>
        !SITEMAP_STATIC_PAGES.some((staticPage) => staticPage.href === link.href),
    );

  const main = [...SITEMAP_STATIC_PAGES, ...cmsPageLinks];

  const portfolio = galleries.map(toPortfolioLink).filter(Boolean);

  return {
    main: dedupeLinks(main),
    services: dedupeLinks([
      ...services.map((item) =>
        withCmsLastmod(
          toInternalLink(item, (slug) => `/service/${encodeURIComponent(slug)}/`),
          item,
        ),
      ),
      {
        label: "Search Engine Optimization",
        href: "/service/seo-agency-dubai/",
        external: false,
        lastmod: "2026-10-13",
      },
      {
        label: "Social Media Agency Dubai",
        href: "/social-media-agency-in-dubai/",
        external: false,
        lastmod: "2026-10-13",
      },
      {
        label: "Web Design Sharjah",
        href: "/web-design-sharjah/",
        external: false,
        lastmod: "2026-11-30",
      },
      {
        label: "Website Design Company JLT Dubai",
        href: "/website-design-company-jlt-dubai/",
        external: false,
        lastmod: "2026-09-08",
      },
      {
        label: "Web Design Abu Dhabi",
        href: "/web-design-abu-dhabi/",
        external: false,
        lastmod: "2026-10-13",
      },
    ]),
    products: dedupeLinks(
      products.map((item) =>
        withCmsLastmod(
          toInternalLink(item, (slug) => `/products/${encodeURIComponent(slug)}/`),
          item,
        ),
      ),
    ),
    blogs: dedupeLinks(
      blogs.map((item) => {
        const link = toInternalLink(item, (slug) => `/blog/${encodeURIComponent(slug)}/`);

        // Real last-modified date from the CMS, used for <lastmod> in sitemap.xml.
        const lastmod = toW3cDate(item?.updated_at);

        return link && lastmod ? { ...link, lastmod } : link;
      }),
    ),
    portfolio: dedupeLinks(portfolio),
  };
}

/* Adds <lastmod> only from the CMS updated_at value. Never invents a date. */
function withCmsLastmod(link, item) {
  const lastmod = toW3cDate(item?.updated_at);

  return link && lastmod ? { ...link, lastmod } : link;
}

function toW3cDate(value) {
  const match = String(value || "").match(/^(\d{4}-\d{2}-\d{2})/);

  return match ? match[1] : null;
}

function dedupeLinks(links) {
  const seen = new Set();

  return links
    .filter((link) => link?.href && link?.label)
    .filter((link) => {
      const key = `${link.external ? "external" : "internal"}:${link.href}`;

      if (seen.has(key)) {
        return false;
      }

      seen.add(key);

      return true;
    });
}

/* Map of sitemap path -> W3C date, for links that have a real modified date. */
export function collectSitemapLastmods(groups) {
  const lastmods = new Map();

  for (const links of Object.values(groups)) {
    for (const link of links) {
      if (link?.href && link.lastmod && link.href.startsWith("/")) {
        lastmods.set(link.href, link.lastmod);
      }
    }
  }

  return lastmods;
}

export function collectSitemapPaths(groups) {
  const paths = new Set();

  for (const links of Object.values(groups)) {
    for (const link of links) {
      if (!link?.href || link.external) {
        continue;
      }

      if (link.href.startsWith("/")) {
        paths.add(link.href);
        continue;
      }

      try {
        const parsed = new URL(link.href);

        if (
          parsed.protocol === "https:" &&
          isRedSpiderHostname(parsed.hostname)
        ) {
          paths.add(
            parsed.pathname.endsWith("/")
              ? parsed.pathname
              : `${parsed.pathname}/`,
          );
        }
      } catch {
        // Ignore invalid URLs.
      }
    }
  }

  return [...paths];
}
