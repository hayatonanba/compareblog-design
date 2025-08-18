import z from "zod";

export const TagSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
});

export type Tag = z.infer<typeof TagSchema>;

export const PostSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  content: z.string(),
  publishedAt: z.string(), // ISO
  tagSlugs: z.array(z.string()),
});

export type Post = z.infer<typeof PostSchema>;
