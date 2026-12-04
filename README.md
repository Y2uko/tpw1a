# Galerie

Astro-powered gallery built as a static site.

For the project brief, architecture, component guide, and testing notes, see
[DOKUMENTACE.md](./DOKUMENTACE.md).

## Build and open locally

Run the production build:

```sh
npm run build
```

Astro writes the complete static site to `dist/`. Open `dist/index.html` directly
in a browser; the pages, navigation, and images use relative paths so they also
work without running a web server. Creator profile pages are generated from
`src/data/creators.json` during the build.

## Adding gallery artwork

Add each artwork as an entry in `src/data/gallery.json`. Set `creatorId` to the
matching creator's `id` from `src/data/creators.json`; multiple entries can use
the same creator ID. The gallery lets visitors choose one creator at a time and
links each artist name to their creator profile. Keep entries grouped in the
same order as creators in `creators.json`, so each artist's work stays together.
The artwork is rendered into static HTML; a small script only switches the
visible creator when a visitor uses the filter.

Image entries can omit `type`. For a comic/manga or game-art feature, set `type`
to `"comic"` or `"game-art"`, add a unique `workSlug` and a short `summary`.
Add additional images for that work as separate entries with the same
`workSlug`; they will appear on its static detail page instead of separately in
the main gallery.

## Development

```sh
npm run dev
```
