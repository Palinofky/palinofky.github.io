# Palinofky website

Static HTML/CSS/JS site for Palinofky (indie app creator). Hosted on GitHub Pages: https://palinofky.github.io

## Tech
- Plain HTML and CSS, no frameworks, no build step.
- JavaScript only for theme toggle (`assets/js/theme.js`).
- `index.html` must be in the repository root.
- Use relative links everywhere (no leading slashes).

## Files
- `index.html` — home page with app cards
- `noteblock.html`, `subshelf.html`, `antibait.html` — per-app detail pages
- `assets/css/style.css` — shared stylesheet; all colors are CSS custom properties in `:root` (dark) and `[data-theme="light"]`
- `assets/js/theme.js` — dark/light toggle, remembers choice in `localStorage`
- Repo images: `assets/images/palinofky-logo.png`, `assets/images/palinofky-banner.png`, `assets/images/palinofky-favicon-*.png` (do not modify or analyze)

## Conventions
- Dark mode is default. Light mode via `data-theme="light"` on `<html>`.
- Brand colors are centralized as CSS variables — do not hardcode hex values in components.
- Each app card links to its own HTML page; whole card is clickable via `.card-link-overlay`.
- App logo (`./palinofky-logo.png`) appears at top of each card.
- Banner (`./palinofky-banner.png`) sits right before `<footer>` on every page.
- Privacy placeholder text on each app page — never invent data-collection, tracking, or legal claims.
- Ko-fi URL is `[KO-FI-URL]` placeholder — replace when provided.
- Favicon `<link>` is commented out in all pages; uncomment after adding the logo.
- No license text in footer (licenses apply per-app, not to the site).
- Copyright: `© 2026 Palinofky` — no personal names.

## Content rules
- All content, code comments, commit messages in English.
- Never invent features, links, prices, or privacy claims — ask if something is missing.
- This is a showcase site: no payments or checkout.
- Repository is public: never commit passwords, API keys, or personal data.

## Adding a new app
1. Create `<appname>.html` modeled on `noteblock.html` (nav, banner, app content, privacy placeholder, footer).
2. Add a card to `index.html#projects` with `./palinofky-logo.png`, title, description, and an overlay link to `<appname>.html`.
3. Add nav link if desired.

## Deployment
- GitHub Pages. No build step — push HTML/CSS/JS as-is.
- Do not commit, push, or publish without explicit approval.
