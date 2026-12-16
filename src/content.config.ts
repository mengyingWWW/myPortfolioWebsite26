import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      /** Keep this case study out of search results and the sitemap (remove once the content is written). */
      noindex: z.boolean().optional(),
      /** Shown in the homepage's Selected Work grid; the rest are listed under More Projects. */
      featured: z.boolean().default(false),
      /** One outbound link under the Overview, e.g. { href: "https://…", label: "View on Steam" }. */
      projectLink: z.object({ href: z.string().url(), label: z.string() }).optional(),
      /** One-liner for the homepage's More Projects list; defaults to summary. */
      listSummary: z.string().optional(),
      year: z.union([z.number(), z.string()]),
      /** Short label for the project page tag, e.g. "0→1 UI/UX Design" */
      type: z.string(),
      /** e.g. "UX Research", "Product Design" */
      method: z.string(),
      /** e.g. "Shipped", "Concept", "Design Delivered" */
      status: z.string(),
      /** e.g. ["B2B SaaS", "AI Startup"] */
      domains: z.array(z.string()),
      /** e.g. "Mobile", "Web", "PC" */
      platform: z.string(),
      /**
       * Path relative to this MDX file, e.g. "../../assets/work/my-project/cover.jpg".
       * Optional: cards show a gray placeholder until it's added.
       */
      cover: image().optional(),
      /** What the cover shows, for screen readers, e.g. "Three phones showing the map app…". */
      coverAlt: z.string().optional(),
      /**
       * Card-only framing. coverScale zooms the cover (below 1 shrinks it); coverFocusX / coverFocusY
       * are the point of the image, in % from its left / top, that lands at the card's center.
       * coverBackground fills any part of the card the image no longer covers; match the image's
       * own background so the edge doesn't show.
       */
      coverScale: z.number().positive().default(1),
      coverFocusX: z.number().min(0).max(100).default(50),
      coverFocusY: z.number().min(0).max(100).default(50),
      coverBackground: z.string().optional(),
      /** "multiply" tints a white-background cover with coverBackground (white turns into it). */
      coverBlend: z.literal('multiply').optional(),
      /**
       * A looping clip played over the cover (card and project hero), e.g. on a device screen.
       * Path under public/, e.g. "/work/my-project/clips/hero.mp4"; a .jpg of the same name is its poster.
       * coverScreen is that area in % of the cover image (left, top, width, height); leave it out for a
       * full-frame clip, which then covers the whole cover (make the cover its first frame).
       */
      coverVideo: z.string().optional(),
      coverScreen: z
        .object({
          x: z.number().min(0).max(100),
          y: z.number().min(0).max(100),
          w: z.number().min(0).max(100),
          h: z.number().min(0).max(100),
        })
        .default({ x: 0, y: 0, w: 100, h: 100 }),
      role: z.string(),
      skills: z.array(z.string()),
      timeline: z.string(),
      tools: z.array(z.string()),
      team: z.array(z.string()),
      summary: z.string(),
      /** Optional headline results shown under the Overview, e.g. [{ value: "15", label: "gaps found" }]. */
      glance: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      /**
       * Case-study accent, as --cs-accent* tokens on the project page; defaults to orange (see
       * [slug].astro). main: rules, pins, chips; text: accent text on white or tint; tint: chosen /
       * highlighted fills; soft: the lightest card fill; border: hairlines on tinted cards.
       */
      accent: z
        .object({ main: z.string(), text: z.string(), tint: z.string(), soft: z.string(), border: z.string() })
        .optional(),
      /**
       * Band of key screens shown full width between the Overview and the case study (see ScreenWall.astro).
       * screens: paths under public/; orientation: "portrait" (phones, default) or "landscape" (desktop).
       */
      screenWall: z
        .object({
          screens: z.array(z.string()).min(1),
          orientation: z.enum(['portrait', 'landscape']).optional(),
          label: z.string().optional(),
          ariaLabel: z.string().optional(),
        })
        .optional(),
      order: z.number(),
    }),
});

export const collections = { work };
