import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metadataDefinition = () =>
  z
    .object({
      title: z.string().optional(),
      ignoreTitleTemplate: z.boolean().optional(),

      canonical: z.url().optional(),

      robots: z
        .object({
          index: z.boolean().optional(),
          follow: z.boolean().optional(),
        })
        .optional(),

      description: z.string().optional(),

      openGraph: z
        .object({
          url: z.string().optional(),
          siteName: z.string().optional(),
          images: z
            .array(
              z.object({
                url: z.string(),
                width: z.number().optional(),
                height: z.number().optional(),
              })
            )
            .optional(),
          locale: z.string().optional(),
          type: z.string().optional(),
        })
        .optional(),

      twitter: z
        .object({
          handle: z.string().optional(),
          site: z.string().optional(),
          cardType: z.string().optional(),
        })
        .optional(),
    })
    .optional();

const postCollection = defineCollection({
  loader: glob({ pattern: ['*.md', '*.mdx'], base: 'src/data/post' }),
  schema: z.object({
    publishDate: z.date().optional(),
    updateDate: z.date().optional(),
    draft: z.boolean().optional(),

    title: z.string(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    /** Alternative text for the cover image. Leave empty for decorative stock photos. */
    imageAlt: z.string().optional(),

    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().optional(),

    metadata: metadataDefinition(),
  }),
});

// ---------------------------------------------------------------------------
// Site content. Edit the files in `src/content/**`; layout lives in the
// components. `.strict()` makes a misspelled field fail the build instead of
// being silently dropped.
// ---------------------------------------------------------------------------

const link = z.object({ text: z.string(), href: z.string() }).strict();
const titled = z.object({ title: z.string(), text: z.string() }).strict();
const stepped = z.object({ step: z.string(), text: z.string() }).strict();

const projectCollection = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z
    .object({
      title: z.string(),
      status: z.string(),
      tags: z.array(z.string()).min(1),
      accent: z.enum(['lime', 'violet', 'amber', 'blue', 'ghost']),
      /** Position in the Work section; the first card is shown full width. */
      order: z.number(),
      /** Live app, usually `<name>.haagsoft.xyz`. Also lists it in the footer. */
      url: z.url().optional(),
      /** Slug of a build-log post in `src/data/post`. */
      postSlug: z.string().optional(),
      draft: z.boolean().default(false),
    })
    .strict(),
});

const siteCollection = defineCollection({
  loader: glob({ pattern: 'site.yaml', base: './src/content/pages' }),
  schema: z
    .object({
      name: z.string(),
      jobTitle: z.string(),
      email: z.email(),
      github: z.url(),
      githubLabel: z.string(),
      footNote: z.string(),
    })
    .strict(),
});

const homeCollection = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: './src/content/pages' }),
  schema: z
    .object({
      title: z.string(),
      hero: z
        .object({
          eyebrow: z.string(),
          availability: z.string(),
          headline: z.array(z.string()).length(3),
          intro: z.string(),
          primaryCta: link,
          secondaryCta: link,
        })
        .strict(),
      marquee: z.array(z.string()),
      trust: z
        .object({
          label: z.string(),
          statement: z.string(),
          lead: z.string(),
          reviewCapacity: z.string(),
          bottleneck: z.array(
            z.object({ label: z.string(), written: z.string(), writtenUnit: z.string(), note: z.string() }).strict()
          ),
          closing: z.string(),
        })
        .strict(),
      northStar: z.object({ label: z.string(), statement: z.string(), steps: z.array(titled) }).strict(),
      loop: z.object({ label: z.string(), heading: z.string(), lead: z.string(), steps: z.array(stepped) }).strict(),
      studio: z.object({ label: z.string(), heading: z.string(), principles: z.array(titled) }).strict(),
      work: z.object({ label: z.string(), heading: z.string(), lead: z.string() }).strict(),
      stack: z
        .object({
          label: z.string(),
          heading: z.string(),
          items: z.array(z.object({ dt: z.string(), dd: z.string() }).strict()),
        })
        .strict(),
      human: z.object({ label: z.string(), quote: z.string(), reading: z.string() }).strict(),
      writing: z.object({ title: z.string(), information: z.string(), count: z.number().int().positive() }).strict(),
      contact: z.object({ label: z.string(), heading: z.string(), aboutLink: link }).strict(),
    })
    .strict(),
});

const aboutCollection = defineCollection({
  loader: glob({ pattern: 'about.yaml', base: './src/content/pages' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      intro: z
        .object({
          label: z.string(),
          headline: z.array(z.string()).length(2),
          text: z.string(),
          image: z.object({ alt: z.string(), caption: z.string() }).strict(),
        })
        .strict(),
      why: z.object({ label: z.string(), paragraphs: z.array(z.string()) }).strict(),
      specialism: z.object({ label: z.string(), heading: z.string(), items: z.array(titled) }).strict(),
      engagement: z
        .object({ label: z.string(), heading: z.string(), steps: z.array(stepped), footer: z.string() })
        .strict(),
      cta: z.object({ heading: z.string() }).strict(),
    })
    .strict(),
});

export const collections = {
  post: postCollection,
  projects: projectCollection,
  site: siteCollection,
  home: homeCollection,
  about: aboutCollection,
};
