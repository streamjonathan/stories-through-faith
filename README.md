# Three Sites — shared Eleventy template

One small template for Jonathan's three free GitHub Pages writing sites.
Much simpler than jonathanmccallum.com on purpose: no search, no images
pipeline, no forms, no analytics. Paper Light feel (Fraunces headings,
Newsreader body, gold / silver / bronze), one post list, RSS, sitemap,
robots.txt, self-referential canonical on every page, About and Privacy pages.

## Making a site from this template

1. Create a new public repo from this template (or copy these files in).
   One repo per site: `basque-faith`, `god-in-japanese`,
   `stories-through-faith`.
2. Edit **only** `_data/site.json`: title, description, language, accent,
   navigation labels, `pathPrefix` (must match the repo name, e.g.
   `/basque-faith/`), `repo`, `aboutText`, `tagline`.
3. Keep only that site's posts in `posts/`. Delete the other sites' drafts.
   Each draft file says which site it belongs to at the top.
4. Push to `main`. In repo Settings → Pages → Source, pick GitHub Actions.
   The workflow builds with the repo name as the path prefix, so every
   internal link works under `streamjonathan.github.io/<repo>/`.

## The pathPrefix trap

Every internal link in templates uses Eleventy's `url` filter
(`{{ '/about/' | url }}`), and absolute URLs use the `htmlBaseUrl` filter.
Never hard-code `/about/` or the full domain in a template or a post.
If a link works locally but 404s live, the prefix is missing — that is
almost always the cause.

## Local test

```sh
npm install
npm run build                       # plain build, no prefix
npx @11ty/eleventy --pathprefix=/stories-through-faith/   # as GitHub Pages serves it
npx @11ty/eleventy --serve          # preview at http://localhost:8080
```

Check the built `_site/` folder: every page's `<link rel="canonical">`
must start with `https://streamjonathan.github.io/<repo>/`, and
`sitemap.xml`, `feed.xml` and `robots.txt` must be present.

## Rhythm

One post a week total, rotating: Basque, Japanese, Stories, then repeat.
About 30 posts per site over 21 months. Judge at 12 months, not 12 weeks.

## Rules

- New writing only. Never copy, translate-and-republish, or lightly
  reword posts between these sites or from jonathanmccallum.com.
- Cross-links are sparse, in context, for readers. No footer network,
  no links page. Each site links once to the main site, on its About page.
- Draft first. Jonathan approves each post in chat before it goes live.
- No analytics, no forms, no cookies. See `privacy.md`.

## Template changes

Shared changes go in a monthly batch (30–60 min). Log them in
`TEMPLATE-CHANGES.md`, then copy the changed shared files into each site
repo and test locally.
