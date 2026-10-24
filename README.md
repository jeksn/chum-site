# chum-site

Landing page for [Chum](https://github.com/jeksn/chum), a free Spotlight replacement for macOS.

Built with Astro + Tailwind CSS v4. All copy comes from the Chum app's README.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npm run preview   # preview the built site
```

## Before deploying

Replace the `https://chum.example.com/` placeholder domain in:

- `src/layouts/Base.astro` (canonical, `og:url`, `og:image`, `twitter:image`, both JSON-LD blocks)
- `public/robots.txt` (sitemap directive)
- `public/sitemap.xml`
