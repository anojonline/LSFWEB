import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* Internal links start with "/" (for example /products/openndx/). The site adds the base path. */
const link = z.object({ label: z.string(), href: z.string() }).strict();

const item = z
  .object({
    label: z.string().optional(), // small text above the title
    title: z.string(),
    text: z.string().optional(),
    insteadOf: z.string().optional(),
    href: z.string().optional(),
  })
  .strict();

/* Menu icon: the id of a symbol in public/icons.svg */
const icon = z.enum(['route', 'circle-nodes', 'envelope', 'mobile-screen', 'layer-group', 'arrows-rotate', 'share-nodes', 'user-tie', 'handshake', 'coins', 'code-merge', 'landmark', 'people-group', 'building-columns', 'book-open-reader', 'file-signature', 'comments']);

/* A page is a hero followed by sections. "block" pulls in entries from another collection. */
const section = z
  .object({
    id: z.string().optional(),
    eyebrow: z.string().optional(),
    title: z.string().optional(),
    /* For the message-flow design. The names to use in parts and route are in message-flow.astro */
    stories: z
      .array(z.object({ name: z.string(), who: z.string(), steps: z.array(z.object({ text: z.string(), technical: z.string(), parts: z.array(z.string()), route: z.array(z.string()) }).strict()) }).strict())
      .optional(),
    intro: z.string().optional(),
    paragraphs: z.array(z.string()).optional(),
    /* A full design: the file name of a component in src/components/designs. Without it, the plain layout is used. */
    design: z.string().optional(),
    layout: z.enum(['cards', 'steps', 'list', 'facts']).default('cards'),
    items: z.array(item).optional(),
    itemsTitle: z.string().optional(),
    /* Products in named groups, for the stack design */
    groups: z
      .array(z.object({ label: z.string(), title: z.string(), text: z.string(), products: z.array(z.object({ id: z.string(), text: z.string() }).strict()) }).strict())
      .optional(),
    links: z.array(link).optional(),
    /* For the field-access design: a sample record, and what each setting means */
    record: z
      .object({ label: z.string(), fields: z.array(z.object({ name: z.string(), grant: z.boolean(), consent: z.boolean() }).strict()), grant: z.string(), consent: z.string() })
      .strict()
      .optional(),
    note: z.string().optional(),
    /* For the readiness design */
    levels: z.array(z.object({ title: z.string(), text: z.string(), agency: z.string(), bridge: z.string(), how: z.string() }).strict()).optional(),
    /* For the fallback-source design: the authoritative source first, then the fallback */
    masterSchema: z.object({ field: z.string(), sources: z.array(z.string()).min(2) }).strict().optional(),
    block: z
      .enum(['products', 'solutions', 'news', 'releases', 'leadership', 'fellows', 'trustees', 'directors', 'projects', 'contact'])
      .optional(),
  })
  .strict();

const products = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/products' }),
  schema: z
    .object({
      name: z.string(),
      order: z.number(),
      icon,
      summary: z.string(),
      github: z.url(),
      chips: z.array(z.string()),
      hero: z.object({ title: z.string(), sub: z.string() }).strict(),
      why: z.array(z.string()),
      /* Shown right after "why" */
      diagram: section.optional(),
      capabilities: z.array(item),
      sections: z.array(section).default([]),
      getStarted: z
        .object({
          tryIt: z.array(item),
          requirements: z.array(z.string()),
          steps: z.array(item),
          rollout: z.array(item),
          rolloutNote: z.string().optional(),
        })
        .strict(),
      technology: z
        .object({
          intro: z.string().optional(),
          flowTitle: z.string().optional(),
          flow: z.array(item).default([]),
          layers: z.array(z.object({ label: z.string(), items: z.array(item) }).strict()),
          caption: z.string().optional(),
          specs: z.array(z.object({ title: z.string(), items: z.array(z.string()) }).strict()),
          repos: z.array(item),
          roadmap: z.array(item),
        })
        .strict(),
      inAction: z.array(
        z.object({ kind: z.string(), date: z.string(), title: z.string(), text: z.string(), links: z.array(link) }).strict(),
      ),
      release: z
        .object({
          version: z.string().optional(), // leave out until the first tagged release
          versionNote: z.string().optional(), // for a product without one single version
          date: z.string().optional(),
          status: z.string(),
          url: z.url(),
          docs: z.url().optional(),
        })
        .strict(),
    })
    .strict(),
});

const solutions = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/solutions' }),
  schema: z
    .object({
      name: z.string(),
      order: z.number(),
      icon,
      title: z.string(),
      product: z.string(), // file name of the product, for example "openndx"
      points: z.array(z.string()),
      proof: z.string().optional(),
    })
    .strict(),
});

const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        photo: image().optional(),
        /* Where the person appears, in which order, and with which title */
        roles: z.array(
          z
            .object({
              group: z.enum(['leadership', 'fellows', 'trustees', 'directors']),
              order: z.number(),
              title: z.string().optional(),
            })
            .strict(),
        ),
        links: z.array(link).default([]),
      })
      .strict(),
});

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      kind: z.enum(['In the news', 'Announcement', 'Release', 'Article', 'Event']),
      source: z.string().optional(),
      url: z.url(),
      draft: z.boolean().default(false),
    })
    .strict(),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      /* Drafts show in "npm run dev" only: no page, menu item or footer link on the live site */
      draft: z.boolean().default(false),
      hero: z
        .object({
          eyebrow: z.string().optional(),
          title: z.string(),
          sub: z.string().optional(),
          links: z.array(link).default([]),
          /* Labels for the moving network beside the title */
          network: z.array(z.string()).optional(),
          live: z.object({ text: z.string(), href: z.string() }).strict().optional(),
        })
        .strict(),
      sections: z.array(section).default([]),
      /* Past projects only */
      project: z
        .object({ order: z.number(), years: z.string(), card: z.string(), facts: z.array(z.object({ label: z.string(), text: z.string(), href: z.string().optional() }).strict()) })
        .strict()
        .optional(),
    })
    .strict(),
});

export const collections = { products, solutions, team, news, pages };
