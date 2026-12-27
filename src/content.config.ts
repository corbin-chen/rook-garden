import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    titleEn: z.string(),
    titleZh: z.string(),
    excerptEn: z.string(),
    excerptZh: z.string(),
    date: z.string(),
    categoryEn: z.string(),
    categoryZh: z.string(),
    cowork: z.string().optional(),
    pdfUrl: z.string(),
    cover: z.string(),
    order: z.number().default(10),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    titleEn: z.string(),
    titleZh: z.string(),
    excerptEn: z.string(),
    excerptZh: z.string(),
    date: z.string(),
    section: z.enum(['commentary', 'creative']).default('commentary'),
    categoryEn: z.string(),
    categoryZh: z.string(),
    pdfUrl: z.string(),
    cover: z.string(),
    order: z.number().default(10),
  }),
});

const stage = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stage' }),
  schema: z.object({
    titleEn: z.string(),
    titleZh: z.string(),
    excerptEn: z.string(),
    excerptZh: z.string(),
    date: z.string(),
    categoryEn: z.string(),
    categoryZh: z.string(),
    cowork: z.string().optional(),
    pdfUrl: z.string(),
    cover: z.string(),
    bookletUrl: z.string().optional(),
    bookletEn: z.string().optional(),
    bookletZh: z.string().optional(),
    audioUrl: z.string().optional(),
    audioEn: z.string().optional(),
    audioZh: z.string().optional(),
    order: z.number().default(10),
  }),
});

export const collections = { works, writing, stage };
