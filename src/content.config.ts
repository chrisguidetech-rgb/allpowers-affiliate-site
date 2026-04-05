import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    image: z.string(),
    affiliateUrl: z.string(),
    couponCode: z.string(),
    description: z.string(),
    capacity: z.string(),
    watts: z.string(),
    weight: z.string(),
    price: z.string(),
  }),
});

export const collections = { products };
