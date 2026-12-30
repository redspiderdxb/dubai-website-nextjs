import { fetchAllBlogPosts } from "./api";
import { blogRedirectedSlugs } from "./blogRedirects.mjs";

/* Posts shown in blog lists, sitemaps and related posts.
   Posts that redirect elsewhere (lib/blogRedirects.mjs) are removed here,
   then the list is paginated again so no page is left short or empty.
   The CMS page size is 10. */

export const BLOG_PAGE_SIZE = 10;

const CACHE_MS = 60 * 1000;

let cache = { at: 0, posts: null, promise: null };

export function isListedBlogPost(post) {
  return Boolean(post?.slug) && !blogRedirectedSlugs.has(post.slug);
}

export async function getListedBlogPosts() {
  if (cache.posts && Date.now() - cache.at < CACHE_MS) {
    return cache.posts;
  }

  if (!cache.promise) {
    cache.promise = fetchAllBlogPosts()
      .then((all) => {
        const list = Array.isArray(all) ? all : [];

        // An empty result means the API failed. Throw so ISR keeps the last good page.
        if (!list.length) {
          throw new Error("Blog list API returned no posts");
        }

        const posts = list.filter(isListedBlogPost);

        cache = { at: Date.now(), posts, promise: null };

        return posts;
      })
      .catch((error) => {
        cache.promise = null;

        throw error;
      });
  }

  return cache.promise;
}

export function getBlogPage(posts, page) {
  const total = posts.length;
  const lastPage = Math.max(1, Math.ceil(total / BLOG_PAGE_SIZE));
  const start = (page - 1) * BLOG_PAGE_SIZE;

  return {
    posts: posts.slice(start, start + BLOG_PAGE_SIZE),
    pagination: {
      current_page: page,
      last_page: lastPage,
      per_page: BLOG_PAGE_SIZE,
      total,
    },
  };
}
