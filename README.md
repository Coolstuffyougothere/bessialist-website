# bessialist.com

The public website for Bessialists: a static site (HTML, CSS and a small script), with no build step.

- `index.html`: the page
- `styles.css`: all styling
- `site.js`: the team builder in the hero
- `CNAME`: tells GitHub Pages which domain to serve

## Publishing

Hosted on GitHub Pages from the `main` branch. Every commit to `main` goes live within a minute or two.

## Security

- A strict Content Security Policy in `index.html`: scripts only from this site, no inline scripts or styles, and no forms or embeds.
- HTTPS enforced by GitHub Pages.
- No cookies, tracking or third-party scripts. Fonts load from Google Fonts. Self-hosting them later removes that last third-party request, which also helps with GDPR.
- Turn on two-factor authentication for the GitHub account, and protect the `main` branch.
