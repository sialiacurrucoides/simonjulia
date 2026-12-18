// src/content.config.ts
import { glob } from "astro/loaders";
import { defineCollection, type CollectionEntry } from "astro:content";
import { z } from "zod";

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()),
  // Optional search-result overrides: the H1 and on-page lead keep using title/description.
  // seoTitle is the whole <title> (no " | author" suffix added), aim for <= 60 chars.
  seoTitle: z.string().max(70).optional(),
  // Meta description, aim for <= 155 chars.
  seoDescription: z.string().max(170).optional(),
  // 1200x630 JPG or PNG in public/, shown when the post is shared on social media.
  // Posts without one get the default share image.
  shareImage: z.object({
    src: z.string().startsWith("/"),
    alt: z.string(),
  }).optional()
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: blogSchema,
});

export type BlogArticle = CollectionEntry<"blog">;

export const collections = {
  blog,
};