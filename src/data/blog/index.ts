import { postsA } from "./posts-a";
import { postsB } from "./posts-b";
import type { BlogPost } from "./types";
export type { BlogPost, BlogCategory } from "./types";

export const blogPosts: BlogPost[] = [...postsA, ...postsB].sort((a, b) => b.published.localeCompare(a.published));
export const blogCategories = [...new Set(blogPosts.map((p) => p.category))];
export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
export const wordCount = (p: BlogPost) =>
  [p.intro, ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ").split(/\s+/).filter(Boolean).length;
export const readMinutes = (p: BlogPost) => Math.max(1, Math.round(wordCount(p) / 220));
