# Code Purple | FRC Team 5827

Official website for Team 5827 Code Purple, a FIRST Robotics Competition team at Lake
Washington High School in Kirkland, Washington.

The site is plain HTML, CSS and JavaScript. There is no build step, no framework and
nothing to install.

## Pages

Each page is a directory with an `index.html`, so URLs stay clean:

| Path                    | URL                    |
| ----------------------- | ---------------------- |
| `docs/index.html`       | `/`                    |
| `docs/about/index.html` | `/about/`              |
| `docs/subteams/index.html` | `/subteams/`        |
| `docs/leadership/index.html` | `/leadership/`    |
| `docs/sponsors/index.html` | `/sponsors/`        |
| `docs/contact/index.html` | `/contact/`          |
| `docs/404.html`         | Not-found fallback     |

## Editing

- Page copy lives in `docs/<page>/index.html`.
- `docs/assets/styles.css` is the site stylesheet; `docs/assets/site.css` adds the static
  mobile-menu and leadership-chart rules.
- `docs/assets/site.js` handles the mobile menu and scroll-reveal animations.
- Images live in `docs/assets/images/`. From a page folder, reference
  `../assets/images/file.jpg`; from the home or 404 page, use
  `assets/images/file.jpg`.
- Every photo, headshot, map and logo is a styled placeholder. Replace the `.ph` block
  with an `<img>` when the final asset is available.
- The sponsor roster is intentionally empty. The Sponsors page invites sponsors rather
  than listing organizations.
- Fonts are loaded from Google Fonts (Jost and Kode Mono).

## Preview locally

```bash
python3 -m http.server 5173 --directory docs
```

Open `http://127.0.0.1:5173/` and visit pages at `/about/`, `/subteams/`,
`/leadership/`, `/sponsors/` and `/contact/`.

`404.html` uses a `/website/` base for GitHub Pages. Use a Pages-style preview at
`/website/`, or GitHub Pages itself, to test unknown paths and their links.

## GitHub Pages

The repository publishes from `main` / `/docs` at
<https://frc5827.github.io/website/>. Commit and push; GitHub Pages rebuilds.

- `docs/.nojekyll` keeps Pages from running Jekyll over the files.
- Each page is a folder with an `index.html`, so `/about/`, `/subteams/`,
  `/leadership/`, `/sponsors/` and `/contact/` work without rewrites.
- Internal links are relative directory links (for example `../about/`), so they work
  under the `/website/` project path.
- `docs/404.html` is served for unknown paths.
- The `<base>` in `404.html` and the `og:url` meta tags assume the project stays at
  `FRC5827/website`. Update those if the repository or domain changes.
