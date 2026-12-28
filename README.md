# quantumstask.com

The official website of QuantumStask: a static site built with Next.js, React, TypeScript,
Tailwind CSS and Motion.

## Run it

Requires Node.js 22.18 or later and pnpm.

```bash
pnpm install
pnpm dev
```

The site opens at http://localhost:3000.

| Command | What it does |
|---|---|
| `pnpm build` | Builds the static site into `out/` (downloads the Geist fonts, so it needs network access) |
| `pnpm start` | Serves `out/` locally |
| `pnpm lint`, `pnpm typecheck` | Static checks |
| `pnpm test:e2e` | Runs the Playwright tests against `out/`; build first. Uses the installed Google Chrome |
| `pnpm brand:assets` | Regenerates the favicons, app icon and share image from the logo |

Any static web server can host `out/`. Configure it to answer unknown addresses with `404.html`.
Production runs on a VPS: see [docs/deploy.md](docs/deploy.md).

## Where things are

| Path | Content |
|---|---|
| `src/config/site.ts` | Name, URLs, contact details, navigation |
| `src/data/products.ts` | The products and the three architecture layers |
| `src/app/globals.css` | Design tokens: colors, type scale, spacing, animations |
| `src/lib/logo-geometry.ts` | The logo, shared by the site and the generated images |
| `infra/` | The container image and the scripts that release and deploy it |
| `src/components/` | `brand`, `ui`, `layout`, `architecture` (the layer diagram), `home` (page sections) |

## Fill in the missing details

Both values live in `src/config/site.ts`. The site hides them until they are set.

- `email`: "Get in Touch" leads to GitHub until there is an address. Once set, it also appears in the footer.
- `socials`: profiles for the footer and for search engines.

The upcoming projects and the GitHub activity panel are in
`src/components/home/open-source-section.tsx`.

## Add a product

1. Add an entry to `src/data/products.ts`. The product page, home page, footer and sitemap follow.
2. Add its icon in `src/components/brand/product-icon.tsx` and its artwork in
   `src/components/brand/product-art.tsx`. `pnpm typecheck` fails until both exist.
3. To place it on the architecture diagram, give the entry a `diagram` position. Without one, the
   product appears everywhere else.
