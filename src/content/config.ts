import { defineCollection, z } from 'astro:content';

const postsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    category: z.enum(['Uber543', '百貨543', '商圈543']),
  }),
});

export const collections = {
  posts: postsCollection,
};
