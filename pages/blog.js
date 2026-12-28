// pages/blog.js

import PageStyles from "../components/seo/PageStyles";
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
    const API_URL = process.env.NEXT_PUBLIC_API_URL;
    const API_KEY = process.env.API_KEY || process.env.NEXT_PUBLIC_API_KEY;

    if (!API_URL || !API_KEY) {
      console.error("Blog API configuration is missing.");

      return {
        props: {
          posts: [],
          pagination: {},
        },

        revalidate: 60,
      };
    }

    const response = await fetch(`${API_URL}/posts?page=1`, {
      method: "GET",

      headers: {
        Accept: "application/json",
        "X-API-KEY": API_KEY,
      },

      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Blog API error: ${response.status}`);
    }

    const data = await response.json();

    return {
      props: {
        posts: data?.data || [],
        pagination: data?.meta || {},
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
