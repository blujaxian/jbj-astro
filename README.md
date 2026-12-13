# jbj-astro

An [Astro](https://astro.build) site styled with Tailwind CSS and built for
Cloudflare Workers.

> TODO: describe the purpose of the site.

## Commands

Requires Node.js `>=22.23.4`.

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Preview the build locally |
| `npm run generate-types` | Generate Cloudflare Worker types |

`npm run dev` and `npm run build` currently fail until the Cloudflare
configuration is migrated from `wrangler.jsonc` to `cloudflare.config.ts`.
