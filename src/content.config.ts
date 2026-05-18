import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const products = defineCollection({
  loader: file('src/content/products.json'),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    category: z.string(),
    brand: z.string().optional(),
    description: z.string(),
    rating: z.number().min(0).max(5).optional(),
    featured: z.boolean().default(false),
    scenario: z.array(z.string()).optional(),
    image: z.string().optional(),
    specs: z.record(z.string()).optional(),
    affiliateLinks: z.array(z.object({
      store: z.string(),
      url: z.string(),
      price: z.number(),
      currency: z.string().default('GBP'),
    })),
  }),
});

const categories = defineCollection({
  loader: file('src/content/categories.json'),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    description: z.string(),
    image: z.string().optional(),
    order: z.number().default(0),
    threat: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/posts' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.date(),
    excerpt: z.string(),
    tags: z.array(z.string()).optional(),
    featuredImage: z.string().optional(),
    scenario: z.string().optional(),
  }),
});

export const collections = { products, categories, posts };
