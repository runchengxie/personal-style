import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { readFile } from 'node:fs/promises';
import { catalog, sections, bilingual } from './catalog';

const read = (file: string) => readFile(file + '.md', 'utf8');

const notes = defineCollection({
  schema: z.object({
    section: z.enum(sections),
    english: z.string().min(1),
    chinese: z.string().min(1),
    zh: z.string(),
    en: z.string().optional(),
    order: z.number(),
  }),
  loader: async () =>
    Promise.all(
      sections.flatMap((section) =>
        Object.entries(catalog[section]).map(async ([id, english], order) => {
          const zh = await read(id + '.zh-CN');
          return {
            id,
            section,
            english,
            order,
            chinese: zh.match(/^# (.+)/)?.[1],
            zh,
            en: bilingual.includes(id) ? await read(id) : undefined,
          };
        }),
      ),
    ),
});
export const collections = { notes };
