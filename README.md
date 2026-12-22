# LSFWEB

The Lanka Software Foundation website, built with [Astro](https://astro.build) and published on GitHub Pages.

## Run it

You need Node 22 (22.23.4 or later).

```sh
npm install
npm run dev     # http://localhost:4321
npm test        # type check, build and link check
```

## Change something

- **Text, people, news and releases** are in `src/content`. You can edit these files on GitHub: open the file, press the pencil, and choose "Create a new branch and start a pull request".
- **A new person**: copy a file in `src/content/team` and put the photo in `src/assets/people`.
- **A news item**: copy a file in `src/content/news`.
- **A page that is not ready**: set `draft: true`. It shows in `npm run dev` only.

Every pull request is built and its links are checked. Read the content rules in [CLAUDE.md](CLAUDE.md) before writing copy.

## Publishing

Merging to `main` publishes the site. This needs one setting, once: **Settings > Pages > Source: GitHub Actions**.

The site address comes from that Pages setting, so moving to opensource.lk needs no code change. Until then, pages ask search engines not to list them.
