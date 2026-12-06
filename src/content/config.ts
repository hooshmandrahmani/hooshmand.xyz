import { z, defineCollection } from "astro:content";

const projectSchema = z.object({
  title: z.string(),
  titlePrefix: z.string().optional(),
  description: z.string(),
  pubDate: z.coerce.date(),
  heroImage: z.string().optional(),
  badge: z.string().optional(),
  category: z.string().optional(),
  institution: z.string().optional(),
  supervisor: z.string().optional(),
  url: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export type ProjectSchema = z.infer<typeof projectSchema>;

const projectCollection = defineCollection({ schema: projectSchema });

export const collections = {
  projects: projectCollection,
};
