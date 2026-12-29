# Palinofky website

Static HTML/CSS/JS site for Palinofky (indie app creator). Hosted on GitHub Pages: https://palinofky.github.io

## Tech
- Plain HTML and CSS, no frameworks, no build step.
- JavaScript only for theme toggle (`assets/js/theme.js`).
- `index.html` must be in the repository root.
- Use relative links for internal assets; absolute URLs for `og:image`.
- System font stack (`-apple-system`, `Segoe UI`, `Roboto`, etc.) — no Google Fonts.

## Files
- `index.html` — home page with app cards
- `noteblock.html`, `subshelf.html`, `antibait.html` — per-app detail pages (noteblock.html includes carousel screenshot gallery and full privacy policy)
- `assets/css/style.css` — shared stylesheet; all colors are CSS custom properties in `:root` (dark) and `[data-theme="light"]`
- `assets/js/theme.js` — dark/light toggle, remembers choice in `localStorage`
- Repo images: `assets/images/palinofky-logo.png`, `assets/images/palinofky-banner.png`, `assets/images/palinofky-favicon-*.png`, `assets/images/noteblock-*.jpg` (do not modify or analyze)

## Conventions
- Dark mode is default. Light mode via `data-theme="light"` on `<html>`.
- Brand colors are centralized as CSS variables — do not hardcode hex values in components.
- Each app card links to its own HTML page; whole card is clickable via `.card-link-overlay`.
- App logo (`assets/images/palinofky-logo.png`) appears at top of each card.
- Banner (`assets/images/palinofky-banner.png`) sits right before `<footer>` on every page.
- Favicons: `assets/images/palinofky-favicon-32.png`, `-64.png`, `-512.png`, plus `apple-touch-icon` — active links in all pages.
- Ko-fi URL: `https://ko-fi.com/palinofky` (used in support section and footer).
- Privacy policy source: `assets/NoteBlock/PRIVACY.md` (content published on `noteblock.html`). For other apps, never invent data-collection, tracking, or legal claims — use placeholder text until real content is provided.
- No license text in footer (licenses apply per-app, not to the site).
- Copyright: `© 2026 Palinofky` — no personal names.
- Header nav links point directly to app pages (`noteblock.html`, `subshelf.html`, `antibait.html`), not anchor sections.
- Responsive nav: stacked vertically below 480px to prevent horizontal scroll.

## Content rules
- All content, code comments, commit messages in English.
- Never invent features, links, prices, or privacy claims — ask if something is missing.
- This is a showcase site: no payments or checkout.
- Repository is public: never commit passwords, API keys, or personal data.

## Adding a new app
1. Create `<appname>.html` modeled on `noteblock.html` (nav, banner, app content, privacy placeholder, footer).
2. Add a card to `index.html#projects` with `assets/images/palinofky-logo.png`, title, description, and an overlay link to `<appname>.html`.
3. Wrap download buttons in `<div class="card-links">` so the card overlay doesn't cover them.
4. Add nav link if desired.

## Deployment
- GitHub Pages. No build step — push HTML/CSS/JS as-is.
- Do not commit, push, or publish without explicit approval.
