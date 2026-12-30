import PageStyles from "../../components/seo/PageStyles";
import Layout from "../../components/layout/Layout";
import SEO from "../../components/seo/SEO";
import BlogPageTitle from "../../components/blog/BlogPageTitle";

import BlogDetailMain from "../../components/blog-details/BlogDetailMain";

import { fetchPosts, fetchPostBySlug } from "../../lib/api";
import { getListedBlogPosts } from "../../lib/blogListing";
import blogRelatedMap from "../../lib/blogRelatedMap.json";

import Image from "next/image";
import Link from "next/link";
import ContactCTA from "../../components/ui/ContactCTA";

import { buildBlogPostSchema } from "../../lib/schema/blogPostSchema";
import blogDigitalMarketingAgencySchema from "../../lib/schema/blog-digital-marketing-agency-dubai.json";
import blogTopItCompaniesSchema from "../../lib/schema/blog-top-it-companies-in-dubai.json";
import blogHowNetflixGeneratesIncomeSchema from "../../lib/schema/blog-how-netflix-generates-income.json";
import blogNetflixBusinessModelSchema from "../../lib/schema/blog-netflix-business-model-how-does-netflix-make-money.json";
import blogTopAppsForJobSearchSchema from "../../lib/schema/blog-top-apps-for-job-search-in-the-uae.json";

const STANDALONE_BLOG_SCHEMAS = {
  "digital-marketing-agency-dubai":
    blogDigitalMarketingAgencySchema["@graph"],
  "top-it-companies-in-dubai": blogTopItCompaniesSchema["@graph"],
  "how-netflix-generates-income": blogHowNetflixGeneratesIncomeSchema["@graph"],
  "netflix-business-model-how-does-netflix-make-money":
    blogNetflixBusinessModelSchema["@graph"],
  "top-apps-for-job-search-in-the-uae":
    blogTopAppsForJobSearchSchema["@graph"],
};

/* Fixed Related Insights for specific articles, in display order.
   Each slug is an existing CMS record fetched at build/ISR time. */
const RELATED_POST_OVERRIDES = {
  "top-it-companies-in-dubai": [
    "how-it-companies-in-the-uae-support-business-scaling",
    "what-to-expect-from-a-modern-it-company-in-dubai-today",
    "choosing-dubai-technology-companies-for-growth",
    "the-growing-demand-for-reliable-it-services-in-dubai",
  ],
};

/* =====================================================
   RELATED INSIGHTS
===================================================== */

/* Original publish date (CMS created_at). updated_at is never used.
   Returns nothing when the date is missing or invalid, so no wrong date shows. */
function RelatedDate({ value, className }) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  const label = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <time className={className} dateTime={date.toISOString()}>
      {label}
    </time>
  );
}

function RelatedInsights({ posts = [] }) {
  const relatedPosts = posts.filter(Boolean).slice(0, 4);

  if (!relatedPosts.length) {
    return null;
  }

  const featured = relatedPosts[0];
  const sidePosts = relatedPosts.slice(1, 4);

  return (
    <section className="rs-related-section">
      <div className="container">
        {/* =================================================
          HEADING
      ================================================= */}

        <div className="rs-related-heading">
          <div className="rs-related-heading-inner">
            <div className="rs-related-title">
              Related <strong>Blog Posts</strong>
            </div>
          </div>
        </div>

        {/* =================================================
          RELATED GRID
      ================================================= */}

        <div className="rs-related-grid">
          {/* =================================================
            FEATURED
        ================================================= */}

          {featured && (
            <Link
              href={`/blog/${featured.slug}/`}
              className="rs-related-featured"
            >
              <div className="rs-related-image">
                <Image
                  src={featured.image || "/assets/img/blog/blog-1.webp"}
                  alt={featured.title || "Related Blog"}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="rs-related-img"
                  unoptimized={featured.image?.startsWith("http")}
                />
              </div>

              <div className="rs-related-overlay">
                <small>
                  {featured.categories?.[0]?.name || "Digital Marketing"}
                </small>

                <div className="rs-related-featured-title">
                  {featured.title || featured.name || "Related Article"}
                </div>

                <RelatedDate
                  value={featured.created_at}
                  className="rs-related-date rs-related-date--light"
                />

                <p>
                  {featured.description ||
                    "Discover useful insights, strategies and ideas."}
                </p>

                <span className="rs-related-read">
                  Read article
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </div>
            </Link>
          )}

          {/* =================================================
            SIDE POSTS
        ================================================= */}

          <div className="rs-related-side">
            {sidePosts.map((item, index) => (
              <Link
                key={item.id || item.slug || index}
                href={`/blog/${item.slug}/`}
                className="rs-related-small"
              >
                <div className="rs-related-small-image">
                  <Image
                    src={item.image || "/assets/img/blog/blog-1.webp"}
                    alt={item.title || "Related Blog"}
                    fill
                    sizes="90px"
                    className="rs-related-small-img"
                    unoptimized={item.image?.startsWith("http")}
                  />
                </div>

                <div className="rs-related-small-content">
                  <span>
                    {item.categories?.[0]?.name || "Digital Marketing"}
                  </span>

                  <div className="rs-related-small-title">
                    {item.title || item.name || "Related Article"}
                  </div>

                  <RelatedDate
                    value={item.created_at}
                    className="rs-related-date"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* =================================================
          VIEW MORE
      ================================================= */}

        <div className="rs-related-more">
          <Link href="/blog/">
            View More
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   PAGE
===================================================== */

export default function BlogDetail({
  post,
  recentPosts,
  pageSchema,
  includeGlobalSchema = true,
}) {
  /* ===================================================
     NOT FOUND
  ================================================== */

  if (!post) {
    return (
      <Layout>
        <PageStyles href="/assets/css/pages/blog-detail.css" />
        <SEO title="Post Not Found" />

        <main className="main">
          <div className="container py-5 text-center">
            <h1>Post Not Found</h1>
          </div>
        </main>
      </Layout>
    );
  }

  /* ===================================================
     SEO
  ================================================== */

  const seoData = {
    title:
      post.seo?.seo_title ||
      post.seo_title ||
      post.title ||
      post.name ||
      "Blog Details - RedSpider",

    description:
      post.seo?.seo_description ||
      post.seo_description ||
      post.description ||
      "Read the full article on the latest trends in web design and development.",

    keywords:
      post.seo?.seo_keywords ||
      post.seo_keywords ||
      "blog details, web design article, redspider blog",

    canonical: `https://www.redspider.ae/blog/${post.slug}/`,

    image:
      post.seo?.seo_image ||
      post.seo_image ||
      post.image ||
      "https://www.redspider.ae/blog-og-image.jpg",

    robots: "index,follow",
  };

  /* ===================================================
     PAGE
  ================================================== */

  return (
    <Layout includeGlobalSchema={includeGlobalSchema}>
      <PageStyles href="/assets/css/pages/blog-detail.css" />
      <SEO {...seoData} pageSchema={pageSchema} />

      <main className="main rs-blog-detail-page">
        {/* =================================================
            BREADCRUMB
        ================================================= */}

        <BlogPageTitle title={post.title || post.name} />

        {/* =================================================
            BLOG DETAIL
        ================================================= */}

        <div className="container rs-blog-wrapper">
          <BlogDetailMain post={post} />
        </div>

        {/* =================================================
            RELATED INSIGHTS
        ================================================= */}

        <RelatedInsights posts={recentPosts} />
        <ContactCTA />
      </main>
    </Layout>
  );
}

/* =====================================================
   STATIC PATHS
===================================================== */

export async function getStaticPaths() {
  try {
    const result = await fetchPosts(1);

    const posts = Array.isArray(result?.posts) ? result.posts : [];

    const paths = posts
      .filter((post) => post?.slug)
      .map((post) => ({
        params: {
          slug: String(post.slug),
        },
      }));

    return {
      paths,
      fallback: "blocking",
    };
  } catch (error) {
    console.error("BLOG PATH ERROR:", error);

    return {
      paths: [],
      fallback: "blocking",
    };
  }
}

/* =====================================================
   STATIC PROPS
===================================================== */

export async function getStaticProps({ params }) {
  try {
    if (!params?.slug) {
      return {
        notFound: true,
        revalidate: 60,
      };
    }

    /* =================================================
       CURRENT POST
    ================================================= */

    const post = await fetchPostBySlug(params.slug);

    if (!post) {
      return {
        notFound: true,
        revalidate: 60,
      };
    }

    const standaloneSchema = STANDALONE_BLOG_SCHEMAS[params.slug] || null;
    const pageSchema = standaloneSchema || buildBlogPostSchema(post);
    const includeGlobalSchema = !standaloneSchema;

    /* =================================================
       RELATED POSTS
    ================================================= */

    const pinnedSlugs = RELATED_POST_OVERRIDES[params.slug];
    const mappedSlugs = blogRelatedMap[params.slug];

    let recentPosts;

    if (pinnedSlugs || mappedSlugs) {
      // Same-topic list built offline in lib/blogRelatedMap.json, so it is the same on every load.
      const slugsToFetch = pinnedSlugs || mappedSlugs;

      const pinnedPosts = await Promise.all(
        slugsToFetch.map((slug) =>
          fetchPostBySlug(slug).catch((error) => {
            console.error(`RELATED POST ERROR (${slug}):`, error);
            return null;
          }),
        ),
      );

      recentPosts = pinnedPosts
        .filter((item) => item && String(item.id) !== String(post.id))
        .slice(0, 4);
    } else {
      const allPosts = await getListedBlogPosts().catch((error) => {
        console.error("RELATED FALLBACK ERROR:", error);
        return [];
      });

      recentPosts = allPosts
        .filter((item) => String(item.id) !== String(post.id))
        .slice(0, 4);
    }

    /* =================================================
       RETURN
    ================================================= */

    return {
      props: {
        post,
        recentPosts,
        pageSchema,
        includeGlobalSchema,
      },

      revalidate: 60,
    };
  } catch (error) {
    console.error("BLOG DETAIL ERROR:", error);

    // Throwing preserves the last successful ISR page and permits a retry.
    throw error;
  }
}
