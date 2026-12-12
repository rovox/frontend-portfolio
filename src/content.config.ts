import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    description: z.string(),
    author: z.string().default('Jose Roberto Vargas Orellana'),
    image: z
      .object({
        url: z.string(),
        alt: z.string(),
      })
      .optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/skills' }),
  schema: z.object({
    icon: z.string(),
    title: z.string(),
    order: z.number(),
    tags: z.array(z.string()).default([]),
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experiences' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    location: z.string(),
    period: z.string(),
    type: z.enum(['professional', 'university']),
    technologies: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    order: z.number(),
    /** Featured roles render in the timeline; the rest in the "prior experience" row. */
    featured: z.boolean().default(true),
    /** One-line achievement shown collapsed in the timeline. */
    summary: z.string().optional(),
    /** Optional local photo for the career timeline (path under /public). */
    image: z.string().startsWith('/').optional(),
    imageAlt: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    blogUrl: z.string().url().optional(),
    preview: z.string().optional(),
    previewCaption: z.string().optional(),
    featured: z.boolean().default(false),
    category: z.enum(['web', 'blockchain', 'mobile', 'design', 'desktop', 'data']),
    tags: z.array(z.string()).default([]),
    order: z.number(),
    /* Project window (ProyectoVentana): every block is optional and only renders when present. */
    role: z.string().optional(),
    year: z.string().optional(),
    /** Up to 3 extra local images (paths under /public) after the main preview. */
    gallery: z.array(z.union([
      z.string().startsWith('/'),
      z.object({ src: z.string().startsWith('/'), caption: z.string() }),
    ])).max(3).optional(),
    problem: z.string().optional(),
    result: z.object({ value: z.string(), label: z.string() }).optional(),
    contributions: z.array(z.string()).max(3).optional(),
    challenge: z.string().optional(),
    /** Client, sector and starting situation. */
    context: z.string().optional(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/education' }),
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    period: z.string(),
    location: z.string(),
    order: z.number(),
    /** Optional local photo for the career timeline (path under /public). */
    image: z.string().startsWith('/').optional(),
    imageAlt: z.string().optional(),
  }),
});

const leadership = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/leadership' }),
  schema: z.object({
    role: z.string(),
    organization: z.string(),
    year: z.string(),
    /** Optional local photo for the career timeline (path under /public). */
    image: z.string().startsWith('/').optional(),
    imageAlt: z.string().optional(),
    order: z.number(),
  }),
});

// Spanish translations live in src/content/<collection>/es/*.md with the same slugs.
const es = <C extends { schema?: unknown }>(c: C, base: string) =>
  defineCollection({ loader: glob({ pattern: '*.md', base }), schema: (c as any).schema });

const skillsEs = es(skills, './src/content/skills/es');
const experiencesEs = es(experiences, './src/content/experiences/es');
const projectsEs = es(projects, './src/content/projects/es');
const educationEs = es(education, './src/content/education/es');
const leadershipEs = es(leadership, './src/content/leadership/es');

export const collections = {
  blog,
  skills,
  experiences,
  projects,
  education,
  leadership,
  skillsEs,
  experiencesEs,
  projectsEs,
  educationEs,
  leadershipEs,
};
