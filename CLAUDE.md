# LSF website

The Lanka Software Foundation website (opensource.lk): a static Astro site on GitHub Pages. The design reference is [LSF Website Prototype v2](https://claude.ai/artifact/Lfqqq5kAZYAep3xcRj6C3P). Each section of the prototype has its own GitHub issue.

## Commands

- `npm run dev`: local site with live reload. Also shows drafts.
- `npm test`: type check, build and link check. Run it before every pull request.

## Content rules

These apply to every page, news item, image caption and page description.

1. **Products, not platforms.** Call LSF's offerings "products" in navigation and copy. Past projects keep their own names.
2. **"Open source"**, not "open code".
3. **The products are OpenNSW, OpenNDX, OpenGovMail and OpenSuperApp.** Do not name or imply any other LSF product. ThunderID is a shared building block, not an LSF product.
4. **No comparisons with third-party products.** Do not name, target or contrast with another company's product or solution. Describe what ours does. Naming a tool that ours works with (a mail app, a database) is fine.
5. **No company or product brand names in promotional copy about Sri Lanka.**
6. **Not only for government.** The products also suit enterprises: OpenNSW for any multi-party approval, OpenGovMail as company email, OpenNDX for consent-based sharing within a group of companies. Do not write copy that rules this out.
7. **Do not play a product down.** Describe what is not available yet as "roadmapped". Never present it as available today, and only call something roadmapped if the product team plans it.
8. **Every fact needs a source.** Do not invent figures, dates, names, quotes or partners. If something is not confirmed, leave it out and say so in the issue. Never publish "TBC".
9. **No "impact in numbers" band** in the first release.

Style: British spelling, sentence case for headings, short plain sentences, curly apostrophes (’) in copy.

Notes about unfinished copy belong in the GitHub issue, never in the content files.

## Where things are

| What | Where |
| --- | --- |
| Products (all four tabs, plus the release shown on /releases/) | `src/content/products/*.yaml` |
| Solutions | `src/content/solutions/*.md` |
| People: leadership, fellows, trustees, directors | `src/content/team/*.md`, photos in `src/assets/people/` |
| News | `src/content/news/*.md` |
| Every other page, including past projects | `src/content/pages/**/*.md` |
| What each content file may contain | `src/content.config.ts` |
| Menu and footer | `src/lib/site.ts`, menu icons in `public/icons.svg` |
| Colours, type and spacing | `src/styles/global.css` |

- Copy lives in `src/content`, not in components.
- `draft: true` on a page or news item keeps it off the live site, and out of the menu and footer.
- A page is a hero plus a list of `sections`. `Section.astro` gives every section a plain layout. To build a section's full design, add `src/components/designs/<name>.astro` with its own `<style>`, and set `design: <name>` on the section in its content file. The component still reads its text from `src/content`.
- Write internal links as `/products/openndx/`, with both slashes. In a component, wrap them in `url()` from `src/lib/site.ts`, because the trial site runs under a sub-folder.
- Use the CSS variables, never raw colours, so light and dark themes both work.

## Working together

- Never push to `main`: merging to `main` publishes the site. Work on a branch and open a pull request with `Closes #<issue>`.
- One section per pull request where possible.
- Never commit confidential information, personal data or credentials.
