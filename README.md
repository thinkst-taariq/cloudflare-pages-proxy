# Cloudflare Pages Proxy

Static Cloudflare Pages site with a Pages Function at `/`.

## Local development

```sh
npm install
npm run dev
```

## Deploy

```sh
npm run deploy
```

The static asset directory is `public/`. Pages Functions live in `functions/` at
the project root, which Wrangler uploads alongside the static assets.
