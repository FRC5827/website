# Code Purple — FRC Team 5827

Official website for Team 5827 Code Purple, a FIRST Robotics Competition team at Lake
Washington High School in Kirkland, Washington.

The site is plain HTML, CSS and JavaScript. There is no build step, no framework and
nothing to install.

## Pages

| File              | Page                     |
| ----------------- | ------------------------ |
| `index.html`      | Home                     |
| `about.html`      | About                    |
| `subteams.html`   | Subteams                 |
| `leadership.html` | Leadership and mentors   |
| `sponsors.html`   | Sponsorship              |
| `contact.html`    | Contact                  |
| `404.html`        | Not-found fallback       |

## Editing

- Page copy lives directly in the HTML files.
- `assets/styles.css` is the site stylesheet; `assets/site.css` adds the static
  mobile-menu rules.
- `assets/site.js` handles the mobile menu and scroll-reveal animations.
- Every photo, headshot, map and logo is a styled placeholder. Replace the `.ph` block
  with an `<img>` when the real asset is available.
- The sponsor roster is intentionally empty. The Sponsors page invites sponsors rather
  than listing organizations.
- Fonts are loaded from Google Fonts (Jost and Kode Mono).

## Preview locally

```bash
python3 -m http.server 5173
```

Open `http://127.0.0.1:5173/`. `404.html` uses a `/website/` base for GitHub Pages, so
preview unknown paths through that path if needed.

## GitHub Pages

The repository publishes directly from `main` / (root) at
<https://frc5827.github.io/website/>. Commit and push; GitHub Pages rebuilds.

- `.nojekyll` keeps Pages from running Jekyll over the files.
- Internal links are relative `.html` files, so they work under `/website/` without a
  router or rewrite rule.
- `404.html` is served for unknown paths.
- The `<base>` in `404.html` and the `og:url` meta tags assume the project stays at
  `FRC5827/website`. Update those if the repository or domain changes.
