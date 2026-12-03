import data from './posts.json';

export const posts = data.posts;
export const categories = data.categories;
export const siteInfo = data.siteInfo;

// Extract unique authors from all posts for the About page team grid
export const authors = Array.from(
  new Map(posts.map((post) => [post.author.name, post.author])).values()
);
