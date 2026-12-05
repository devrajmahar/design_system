# Theme Studio

Static HTML, CSS, and browser JavaScript theme playground. There is no React, Next.js, Tailwind build, package install, or Node server at runtime. The existing Tailwind utility styles are included in `styles.css`.

## Run locally

On Windows, double-click `start.cmd` or run it from a terminal:

```powershell
.\start.cmd
```

Keep that window open, then visit <http://127.0.0.1:8000>. To choose another port, run `.\start.cmd --port 9000`.

You can also start the server directly with Python:

```bash
python serve.py
```

If port 8000 is already in use, run `python serve.py --port 9000` and open <http://127.0.0.1:9000>.

You can also place these files on any static host. Keep `index.html`, `styles.css`, `app.js`, `brand-checks.js`, the root `.woff2` font files, `media/`, `brand-assets/`, and the three root icon files together. The Brand tab's format checks require an HTTP server because browsers do not allow its asset fetches from `file://`.

## Edit the theme

- [CSS.md](CSS.md) is the design system specification: every token, its light and dark value, and the rules for using them. When the CSS and CSS.md disagree, CSS.md wins.
- [platform-CSS.md](platform-CSS.md) and [website-CSS.md](website-CSS.md) are CSS.md narrowed to one place each (rules, tokens, buttons; the platform also has the order book and footprint, the website also has typography) with that place's complete CSS at the end. Give an agent only the file for the place it works on. When CSS.md changes, update them to match.
- The token blocks follow CSS.md's token tables and live in five places that must match: the token section of `styles.css`, the `#live-theme` style and the `#theme-css` textarea in `index.html` (the editor's reset value), and the CSS at the end of `platform-CSS.md` and `website-CSS.md`.
- Edit the CSS variables in the **Live CSS editor** to preview changes immediately, then use **Copy CSS** to save them. **Reset** returns to the CSS.md values.
- `--text-default` is the native app's content text; website copy uses `--text-primary`. The **Platform / Website** switch in the header points `--text-default` at `--text-primary` so you can preview website text and icons. `--surface-backdrop` is native-only.
- Buttons use the six CSS.md variants as plain CSS classes: `button` plus `button-default`, `button-secondary`, `button-inverse`, `button-accent`, `button-danger` or `button-ghost`, and an optional size (`button-sm`, `button-lg`, `button-icon-sm`, `button-icon`, `button-icon-lg`).
- The order book and the footprint chart share one CSS.md configuration: flat fill at 0.8 opacity with a full-opacity border, built from existing tokens (no order book or footprint tokens). Only sizing differs between them. The website's order books are hard-coded in the website and are not part of this system.
- The UI uses TWK Lausanne (`--font-sans`) at weight 400. The font files live in the project root; keep them beside `styles.css`. `--font-mono` names Geist Mono, which is not bundled here, so mono text falls back to the system monospace font.
- `styles.css` contains the compiled utility styles and component rules from the previous Tailwind setup, renamed to the CSS.md tokens. It is committed, so running the site needs no build step. Edit this file directly when changing component styles or adding utility classes.
- `app.js` handles tabs, the light/dark toggle, editor, form, icons, dashboard navigation, order books, and trading panel. `brand-checks.js` validates the included brand assets.

Brand asset guidance is in [brand-assets/usage.md](brand-assets/usage.md).
