// pages/blog.js

import PageStyles from "../components/seo/PageStyles";
import { getBlogPage, getListedBlogPosts } from "../lib/blogListing";
import Layout from "../components/layout/Layout";
import SEO from "../components/seo/SEO";
import BlogHero from "../components/blog/BlogHero";
import BlogList from "../components/blog/BlogList";
import BlogCTA from "../components/blog/BlogCTA";

import blogSchema from "../lib/schema/blog.json";

// Also rendered by pages/blog/page/[page].js for page 2 onwards.
export default function Blog({ posts, pagination }) {
  const page = Number(pagination?.current_page) || 1;

  const seoData = {
    title:
      page > 1
        ? `Blog - Web Design & Digital Marketing Insights - Page ${page} | RedSpider`
        : "Blog - Web Design & Digital Marketing Insights | RedSpider",

    description:
      "Explore expert insights on web design, SEO, e-commerce, and digital marketing trends in Dubai and the UAE — from RedSpider's blog.",

    keywords:
      "web design blog, development insights, redspider blog, digital marketing tips",

    canonical:
      page > 1
        ? `https://www.redspider.ae/blog/page/${page}/`
        : "https://www.redspider.ae/blog/",

    image: "https://www.redspider.ae/blog-og-image.jpg",

    robots: "index,follow",
  };

  return (
    <Layout>
      <PageStyles href="/assets/css/pages/blog.css" />

      <SEO {...seoData} pageSchema={blogSchema["@graph"]} />

      <BlogHero />

      <BlogList posts={posts} pagination={pagination} />

      <BlogCTA />
    </Layout>
  );
}

// ============================================
// Server-side Initial Blog Data
// ============================================

export async function getStaticProps() {
  try {
    // Throws on an API failure, which keeps the last good page.
    const listed = await getListedBlogPosts();
    const { posts, pagination } = getBlogPage(listed, 1);

    return {
      props: {
        posts,
        pagination,
      },

      revalidate: 60,
    };
  } catch (error) {
    console.error("Error fetching initial blog posts:", error);

    return {
      props: {
        posts: [],
        pagination: {},
      },

      revalidate: 60,
    };
  }
}
