# Code Purple — FRC Team 5827

Official website for Team 5827 Code Purple, a FIRST Robotics Competition team at Lake
Washington High School in Kirkland, Washington.

## Run locally

```bash
bun install
bun run dev        # http://127.0.0.1:5173
```

## Build

```bash
bun run build      # typecheck + production build in dist/
bun run preview
```

## Deploying

The build is a static Vite bundle in `dist/`. Routing is client-side, so the host needs an
SPA fallback that rewrites unknown paths to `/index.html` (Netlify: `/* /index.html 200`,
Cloudflare Pages: `/* /index.html 200`, Vercel: rewrite all to `/`).

## Placeholders

Every photo is a deliberate placeholder, not a missing asset:

- Photos and mascot artwork: `src/components/Placeholder.tsx`
- Interim wordmark in the nav/footer: `src/components/Logo.tsx`

The sponsor roster is intentionally empty: the site invites sponsors rather than listing
them. Replace each photo slot with an `<img>` when the team supplies the asset. Team facts,
subteams and leadership roles live in `src/data/site.ts`; design tokens are in
`src/index.css`.

