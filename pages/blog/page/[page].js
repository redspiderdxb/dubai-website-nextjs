// Blog listing pages 2 onwards: /blog/page/2/, /blog/page/3/ ...

import { getBlogPage, getListedBlogPosts } from "../../../lib/blogListing";

export { default } from "../../blog";

export async function getStaticPaths() {
  // Each page is rendered on its first request, then cached.
  return {
    paths: [],
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  // Accept plain page numbers only (not "abc", "0" or "02").
  if (!/^[1-9]\d{0,4}$/.test(params.page)) {
    return { notFound: true };
  }

  const page = Number(params.page);

  if (page === 1) {
    return {
      redirect: {
        destination: "/blog/",
        permanent: true,
      },
    };
  }

  // Throws on an API failure, which keeps the last good page instead of caching a 404.
  const listed = await getListedBlogPosts();
  const { posts, pagination } = getBlogPage(listed, page);

  if (!posts.length) {
    return {
      notFound: true,
      revalidate: 60,
    };
  }

  return {
    props: { posts, pagination },
    revalidate: 60,
  };
}
