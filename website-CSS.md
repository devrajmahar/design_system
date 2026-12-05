# Website CSS

The Aeris design system for the **Website (website and landing pages)** only: every token it uses, its value in both themes, and the rules for using them. Everything in this file applies to the website. Do not use it for the platform: the platform has its own file, `platform-CSS.md`.

This file is generated from `CSS.md`, the shared specification. Do not edit it by hand: change `CSS.md` and regenerate.

## Changing the design system

- Values the user supplies are the source of truth. Apply them exactly as given, keeping token
  names and values; don't rewrite or supplement them.
- Change `CSS.md` first; this file and the CSS at the end of it are regenerated from it.
- Design system changes are made in this repository only; no other repository needs an update.

## How to read this file

- **Token names** are written as CSS custom properties, `--group-role[-state]`, for example
  `--border-secondary-hover`. Other platforms keep the same words and change only the casing:
  Rust `theme.colors.border_secondary_hover`, JavaScript `borderSecondaryHover`. Never rename a token
  per platform.
- **Themes.** Light is the base theme. Dark applies inside any element with the `dark` class (the
  website puts it on `<html>`, and on the hero and footer, which are always dark). A token missing
  from the dark column has the same value in both themes.
- **Derived values** use CSS `color-mix(in srgb, A p%, B)`: p% of color A mixed with color B in
  sRGB. `transparent` as B means A at p% opacity. Platforms without `color-mix` must compute the same
  result and must not pick a different shade.
- **References** such as `var(--accent)` mean "the current value of that token in the same theme".

## Rules

1. **Use tokens, never literal values.** No hard-coded color, alpha tint, radius, border width or
   font in UI code, inline styles or configuration. If a state has no token, add the token here
   first, then implement it.
2. **Don't invent or rename tokens** outside this file.
3. **Surfaces pair with their own borders.** Anything on `surface-primary` uses `border-primary`;
   anything on `surface-secondary` uses `border-secondary`. Hairline rules and list rows use
   `border-divider`.
4. **Hover makes a border stronger, never weaker.** In both themes, every `-hover` border token is
   higher contrast against its surface than the rest token. Hover never removes a border.
5. **Press and open states** reuse the hover border (or `active-bg` for borderless controls).
   Nothing else changes on press.
6. **Focus.** Keyboard focus turns the control's 1px border (or a 1px inset outline when there is no
   border) `ring-primary`. No glow, no thicker ring.
7. **No shadows** on cards, buttons, menus or dialogs.
8. **Borders are always `border-width` (1px).**
9. **Cards.** Bento and provider cards sit on `surface-secondary` with a `border-divider` edge that
   turns `border-divider-hover` on hover. Visuals inside them (charts, tiles, chips, inner buttons)
   sit on `surface-primary` so they don't blend into the card. Link cards sit on
   `surface-secondary` with a `border-secondary` edge that turns `border-secondary-hover` on hover.
   Pricing cards sit on `surface-primary` with a `border-primary` edge and no corner radius.
10. **Text roles.** `text-primary` for content, `text-secondary` for supporting copy, `text-tertiary`
    for icons and disabled text, `text-dim` for small labels. The light theme's `text-primary` is
    a dark charcoal, not pure black; the dark theme's is `#eeeeee`, not pure white.
11. **Pair fills with their text token:** `accent` with `text-inverse`, `danger` with
    `danger-foreground`, `positive-subtle` with `text-positive`, `negative-subtle` with
    `text-negative`.
12. **Market colors.** Positive and negative data use `positive*` / `negative*` fills
    and `text-positive` / `text-negative` text, never `accent` or `danger`. That covers bars, lines,
    candles, big-trade bubbles (subtle fill, full-color outline), order book sides (see Order book)
    and gains and losses. There are no separate candle, bubble or order book tokens.
13. **Buy and sell are actions, not data.** A market buy is the `accent` button and a market sell
    is the `danger` button. Resting buy orders and long positions use `accent-subtle` with `accent`
    text; resting sell orders and short positions use `negative-subtle` with `text-negative`.
    There are no separate buy or sell tokens.
14. **Native-only tokens are not part of the website.** `surface-backdrop`, `text-default` and the
    `button-fill*` tokens belong to the desktop app and are left out of this file. Never reference them.
15. **Motion.** Color changes transition over 150ms. With `prefers-reduced-motion: reduce`, all
    transitions are effectively instant.

## Tokens

### Surfaces

| Token | Light | Dark | Use |
|---|---|---|---|
| `--surface-primary` | `#ffffff` | `#000000` | Page background. Pricing cards, inputs' page, inner tiles inside secondary cards. |
| `--surface-secondary` | `#f0f2f4` | `#0c0c0c` | Raised cards (bento, provider, link cards), panels, secondary buttons. |
| `--surface-control` | `#f5f6f7` | `#191917` | Active segment of a segmented control (billing switch, theme switch). |

### Borders

| Token | Light | Dark | Use |
|---|---|---|---|
| `--border-width` | `1px` | `1px` | Every border. Always 1px. |
| `--border-primary` | `#e5e6e8` | `#333333` | Edge of anything on `surface-primary`: pricing cards, default buttons, segmented controls. |
| `--border-primary-hover` | `#cfd3d6` | `#444444` | Hover / open state of a `border-primary` edge. Always stronger than rest. |
| `--border-secondary` | `#e4e7e9` | `#555555` | Edge of anything on `surface-secondary`: secondary buttons, link cards. |
| `--border-secondary-hover` | `#c4c9cc` | `#888888` | Hover / open state of a `border-secondary` edge. |
| `--border-divider` | `#dddddd` | `#222222` | Hairline rules: header and footer rules, list rows, FAQ rows, bento card edges. |
| `--border-divider-hover` | `#c4c9cc` | `#333333` | Hover state of a `border-divider` edge (bento cards). |
| `--border-divider-strong` | `#cfd3d6` | `#444444` | Stronger rule inside a card (the pricing card's count row). |

### Text

| Token | Light | Dark | Use |
|---|---|---|---|
| `--text-primary` | `#1a1d1c` | `#eeeeee` | Headings, body copy, labels, prices: all website copy. Never pure black or white. |
| `--text-secondary` | `#707776` | `#aaaaaa` | Descriptions, captions, supporting copy. |
| `--text-tertiary` | `#999999` | `#777777` | Icons beside text, axis labels, disabled text. |
| `--text-dim` | `#8d9092` | `#777777` | Small labels and inactive controls (unselected segments, dates, bylines). |
| `--text-inverse` | `#ffffff` | `#ffffff` | Text on `accent` fills. |
| `--text-positive` | `#1f8a5e` | `#3cc981` | Gains, positive KPIs, success chips. |
| `--text-negative` | `#f23645` | `#f23645` | Losses. |
| `--text-danger` | `var(--danger)` | `#ffa2a2` | Error text. |
| `--text-warning` | `#ff6900` | `#ffb86a` | Warning text. |

### Interaction fills

| Token | Light | Dark | Use |
|---|---|---|---|
| `--hover-bg` | `#f2f2f2` | `#272727` | Hover fill of ghost buttons, menu rows and nav links on `surface-primary`. |
| `--active-bg` | `#ebebeb` | `#2e2e2e` | Pressed / open fill of the same. |
| `--hover-bg-subtle` | `color-mix(in srgb, var(--hover-bg) 50%, var(--surface-primary))` | `color-mix(in srgb, var(--hover-bg) 50%, var(--surface-primary))` | Hover / press fill of the `default` button. Lighter than `hover-bg` so the hover border stays dominant. |
| `--hover-bg-secondary` | `#ededed` | `#424242` | Hover fill of rows on `surface-secondary` layers (menus). |
| `--active-bg-secondary` | `#e6e6e6` | `#484848` | Pressed / open fill of the same. |
| `--disabled-bg` | `#f7f7f7` | `#161616` | Fill of any disabled control. |

### Accent and focus

| Token | Light | Dark | Use |
|---|---|---|---|
| `--accent` | `#0066ff` | `#0066ff` | Brand blue: accent buttons, links, highlights. |
| `--accent-hover` | `color-mix(in srgb, var(--accent) 80%, transparent)` | `color-mix(in srgb, var(--accent) 80%, transparent)` | Hover fill of accent buttons; link hover. |
| `--accent-active` | `#0050b2` | `#0050b2` | Pressed fill of accent buttons; link press. |
| `--accent-disabled` | `color-mix(in srgb, var(--accent) 30%, var(--surface-primary))` | `color-mix(in srgb, var(--accent) 35%, var(--surface-primary))` | Disabled accent fill. |
| `--accent-disabled-foreground` | `color-mix(in srgb, var(--accent) 65%, var(--surface-primary))` | `color-mix(in srgb, var(--accent) 65%, white)` | Text on a disabled accent fill. |
| `--accent-subtle` | `color-mix(in srgb, var(--accent) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--accent) 22%, var(--surface-primary))` | Faint accent tint behind accent content. |
| `--ring-primary` | `var(--accent)` | `var(--accent)` | Keyboard focus. Every focused control's border (or 1px outline) turns this color. |

### Danger and warning

| Token | Light | Dark | Use |
|---|---|---|---|
| `--danger` | `#f7525f` | `#f7525f` | Danger button fill, invalid-field border. |
| `--danger-hover` | `#e5404d` | `#f96a75` | Danger button hover (darker in light, lighter in dark). |
| `--danger-disabled` | `#ffc9c9` | `#6b3135` | Disabled danger fill. |
| `--danger-disabled-foreground` | `#ffa2a2` | `#d0646c` | Text on a disabled danger fill. |
| `--danger-ring` | `#ffc9c9` | `#c10007` | 3px halo around an invalid field. |
| `--danger-foreground` | `#ffffff` | `#ffffff` | Text on a danger fill. |
| `--warning` | `#ff6900` | `#ff6900` | Flatten action and warning fills. |
| `--warning-hover` | `#e05c00` | `#ff7b1f` | Hover of a warning fill. |
| `--warning-foreground` | `#ffffff` | `#ffffff` | Text on a warning fill. |
| `--warning-subtle` | `#ffedd4` | `#7e2a0c` | Warning callout background. |

### Inverse button and pricing

| Token | Light | Dark | Use |
|---|---|---|---|
| `--button-inverse-bg` | `#0b110d` | `#ffffff` | Inverse button fill: the other theme's primary surface. |
| `--button-inverse-text` | `#ffffff` | `#000000` | Text on the inverse fill. |
| `--button-inverse-hover` | `#252d2b` | `#eeeeee` | Reserved. The inverse button goes hollow on hover instead (see Buttons). |
| `--text-plan-free` | `#6b6b68` | `#858582` | Free plan name. |
| `--text-plan-plus` | `#1f6fc1` | `#68a5df` | Plus plan name. |
| `--text-plan-pro` | `#9a6200` | `#d4a65a` | Pro plan name. |
| `--text-plan-ultra` | `#7a3fc4` | `#b48ae6` | Ultra plan name. |
| `--text-plan-price-free` | `#007d54` | `#00c987` | The `$0` price. |

### Positive and negative

| Token | Light | Dark | Use |
|---|---|---|---|
| `--positive` | `#55b891` | `#55b891` | Rising bars, lines and candles; buy bubble outline; positive markers. |
| `--positive-subtle` | `#e5f8ef` | `#142a21` | Positive gradient start, chip fill, buy bubble fill, order book bid depth bar. |
| `--negative` | `#b95d6f` | `#b95d6f` | Falling bars, lines and candles; sell bubble outline. |
| `--negative-subtle` | `#f6e3e7` | `#2e171c` | Negative gradient start, sell bubble fill, order book ask depth bar, resting sell order fill. |

### Accent palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--indigo` | `#615fff` | `#615fff` | Feature tone. |
| `--indigo-subtle` | `#e0e7ff` | `#312c85` |  |
| `--purple` | `#ad46ff` | `#ad46ff` | Feature tone. |
| `--purple-subtle` | `#f3e8ff` | `#59168b` |  |

### Color choices (same in both themes)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--swatch-gray` | `#6b7280` | `#6b7280` |  |
| `--swatch-blue` | `#335cff` | `#335cff` |  |
| `--swatch-orange` | `#ff7a45` | `#ff7a45` |  |
| `--swatch-red` | `#fb3748` | `#fb3748` |  |
| `--swatch-green` | `#18b66a` | `#18b66a` |  |
| `--swatch-amber` | `#f5a623` | `#f5a623` |  |
| `--swatch-violet` | `#7c4dff` | `#7c4dff` |  |
| `--swatch-sky` | `#45b8f2` | `#45b8f2` |  |
| `--swatch-default` | `var(--swatch-blue)` | `var(--swatch-blue)` | The swatch a new color choice starts with. |
| `--session-plan-level` | `#f5a623` | `#f5a623` | Session-plan chart level line. |

### Radius (same in both themes)

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | `1px` | Chart bar tops. |
| `--radius-sm` | `2px` | Small chart marks. Not used on candles: candle bodies are square. |
| `--radius-md` | `3px` | Every control: buttons, chips, tabs, inputs, segmented controls, menu rows. |
| `--radius-lg` | `4px` | Inner tiles, chart tiles, inset windows. |
| `--radius-xl` | `6px` | Cards, panels, menus, dialogs, product windows. |
| `--radius-2xl` | `10px` | Hero product frame. |
| `--radius-full` | `9999px` | Pills and toggle tracks. |
| `--radius-circle` | `50%` | Dots, avatars, round icons. |

### Typography (same in both themes)

| Token | Value | Use |
|---|---|---|
| `--font-sans` | `"TWK Lausanne", sans-serif` | Body and UI text. |
| `--font-mono` | `"Geist Mono", monospace` | Numbers, code, tickers, timestamps. |
| `--font-weight-normal` | `400` | Body text. |
| `--font-weight-emphasis` | `700` | Emphasis. |
| `--font-weight-strong` | `700` | Strong emphasis. |
| `--font-feature-tabular-numerals` | `"tnum"` | Enable on numbers that change in place (prices, timers). |

Fonts: TWK Lausanne 400 and 700 (`woff2`) and Geist Mono 400, 500 and 700 (`ttf`), all
`font-display: swap`. Files live in `src/styles/assets/fonts/`. The website also uses Season Mix
for the brand wordmark only.

## Buttons

Six variants, and no others. All share: `border-width` border, `radius-md` corners, a 150ms color
transition, no shadow, `ring-primary` border on keyboard focus. A disabled button has a transparent
border, `disabled-bg` fill and `text-tertiary` text, and ignores the pointer (accent and danger use
their own disabled tokens, below).

| Variant | Rest | Hover | Press / open | Disabled | Use for |
|---|---|---|---|---|---|
| `default` | `surface-primary` fill, `border-primary` border, `text-primary` text | border `border-primary-hover`, fill `hover-bg-subtle` | border `border-primary-hover`, fill `hover-bg-subtle` | shared disabled | Normal actions |
| `secondary` | `surface-secondary` fill, `border-secondary` border, `text-primary` text | border `border-secondary-hover` | border `border-secondary-hover` | shared disabled | Secondary actions such as Sign in, selected tabs |
| `inverse` | `button-inverse-bg` fill and border, `button-inverse-text` text | hollow: transparent fill, `text-primary` text and border | same as hover | shared disabled | Main calls to action such as Download and plan buttons |
| `accent` | `accent` fill, transparent border, `text-inverse` text | fill `accent-hover` | fill `accent-active` | `accent-disabled` fill, `accent-disabled-foreground` text | Accent calls to action (hero Download), market buy |
| `danger` | `danger` fill, transparent border, `danger-foreground` text | fill `danger-hover` | fill `danger-hover` | `danger-disabled` fill, `danger-disabled-foreground` text | Destructive confirmations and market sell |
| `ghost` | transparent fill and border, `text-primary` text | fill `hover-bg` | fill `active-bg` | shared disabled | Menus, toolbars, unselected tabs |

Sizes (height, horizontal padding, text size):

| Size | Height | Padding | Text |
|---|---|---|---|
| `sm` | 24px | 8px | 12px |
| `default` | 28px | 10px | 14px |
| `lg` | 32px | 12px | 14px |
| `icon-sm` / `icon` / `icon-lg` | 24 / 28 / 32px square | none | none |

Segmented controls (billing switch, theme switch) are not buttons: a `border-primary` frame with
4px padding at `radius-md`; the selected segment is `surface-control` with `text-primary` text, the
others `text-dim`, turning `text-primary` on hover.

## Order book

One style for every order book on the website: landing-page heroes, feature sections and any other marketing preview.

| Part | Style |
|---|---|
| Bid bar | gradient from `positive-subtle` (inner end) to `positive` (outer tip), `border-width` border in `positive`, square corners (no radius) |
| Ask bar | gradient from `negative-subtle` (inner end) to the ask colour (outer tip), `border-width` border in the ask colour; the ask colour is `#ffacbf` in the light theme and `negative` in the dark theme, square corners (no radius) |
| Size text | `text-primary`, on the subtle end of the bar |
| Muted cell | opacity 0.45 |
| Price text | `text-secondary` |
| Edge fade | the book fades to transparent over its last 28% |

## Base rules

- `box-sizing: border-box` everywhere.
- Page background `surface-primary`, body font `font-sans` at `font-weight-normal`, antialiased.
- Focus: `:focus-visible` draws a 1px `ring-primary` outline inset by 1px.
- Text selection: `accent` at 30% opacity.
- Unstyled form fields: `border-secondary` border on `surface-secondary`, placeholder
  `text-secondary`, `ring-primary` focus. The website's styled fields (`.af-field`) sit on
  `surface-primary` with a `border-primary` edge at `radius-md`.
- Scrollbars: thin, `text-secondary` thumb on a `surface-primary` track, `radius-full` thumb.

## Where this is implemented

| Place | What it holds |
|---|---|
| `src/app/globals.css`, section 1b | Every token above, the base rules, and the `.button-*` plain-CSS button classes |
| `src/app/globals.css`, `@theme` | Tailwind names for the tokens (`bg-surface-secondary`, `border-border-primary`, …) |
| `src/components/ui/button.tsx` | The six button variants for React |
| `infra/lib/auth_branding.ts` | Reads the tokens from `globals.css` to brand the hosted sign-in pages |
| `src/lib/site_colors.ts` | Reads `surface-primary` for the browser theme color |

## CSS

The complete website stylesheet: tokens, base rules, buttons and the order book. Copy it as is.

```css
/* ======================================================================
   AERIS DESIGN SYSTEM: WEBSITE CSS (website and landing pages only)
   Generated from CSS.md. Do not use this file in the desktop app: use the Platform CSS.
   Contents: tokens (without the native-only --surface-backdrop, --text-default and --button-fill*), base rules, buttons, and the
   landing-page order book style, which every order book on the website uses.
   ====================================================================== */

:root {
  /* Surfaces */
  --surface-primary: #ffffff;
  --surface-secondary: #f0f2f4;
  --surface-control: #f5f6f7;

  /* Borders */
  --border-width: 1px;
  --border-primary: #e5e6e8;
  --border-primary-hover: #cfd3d6;
  --border-secondary: #e4e7e9;
  --border-secondary-hover: #c4c9cc;
  --border-divider: #dddddd;
  --border-divider-hover: #c4c9cc;
  --border-divider-strong: #cfd3d6;

  /* Text */
  --text-primary: #1a1d1c;
  --text-secondary: #707776;
  --text-tertiary: #999999;
  --text-dim: #8d9092;
  --text-inverse: #ffffff;
  --text-positive: #1f8a5e;
  --text-negative: #f23645;
  --text-danger: var(--danger);
  --text-warning: #ff6900;

  /* Interaction fills */
  --hover-bg: #f2f2f2;
  --active-bg: #ebebeb;
  --hover-bg-subtle: color-mix(in srgb, var(--hover-bg) 50%, var(--surface-primary));
  --hover-bg-secondary: #ededed;
  --active-bg-secondary: #e6e6e6;
  --disabled-bg: #f7f7f7;

  /* Accent and focus */
  --accent: #0066ff;
  --accent-hover: color-mix(in srgb, var(--accent) 80%, transparent);
  --accent-active: #0050b2;
  --accent-disabled: color-mix(in srgb, var(--accent) 30%, var(--surface-primary));
  --accent-disabled-foreground: color-mix(in srgb, var(--accent) 65%, var(--surface-primary));
  --accent-subtle: color-mix(in srgb, var(--accent) 12%, var(--surface-primary));
  --ring-primary: var(--accent);

  /* Danger and warning */
  --danger: #f7525f;
  --danger-hover: #e5404d;
  --danger-disabled: #ffc9c9;
  --danger-disabled-foreground: #ffa2a2;
  --danger-ring: #ffc9c9;
  --danger-foreground: #ffffff;
  --warning: #ff6900;
  --warning-hover: #e05c00;
  --warning-foreground: #ffffff;
  --warning-subtle: #ffedd4;

  /* Inverse button and pricing */
  --button-inverse-bg: #0b110d;
  --button-inverse-text: #ffffff;
  --button-inverse-hover: #252d2b;
  --text-plan-free: #6b6b68;
  --text-plan-plus: #1f6fc1;
  --text-plan-pro: #9a6200;
  --text-plan-ultra: #7a3fc4;
  --text-plan-price-free: #007d54;

  /* Positive and negative */
  --positive: #55b891;
  --positive-subtle: #e5f8ef;
  --negative: #b95d6f;
  --negative-subtle: #f6e3e7;

  /* Accent palette */
  --indigo: #615fff;
  --indigo-subtle: #e0e7ff;
  --purple: #ad46ff;
  --purple-subtle: #f3e8ff;

  /* Color choices */
  --swatch-gray: #6b7280;
  --swatch-blue: #335cff;
  --swatch-orange: #ff7a45;
  --swatch-red: #fb3748;
  --swatch-green: #18b66a;
  --swatch-amber: #f5a623;
  --swatch-violet: #7c4dff;
  --swatch-sky: #45b8f2;
  --swatch-default: var(--swatch-blue);
  --session-plan-level: #f5a623;

  /* Radius */
  --radius-xs: 1px;
  --radius-sm: 2px;
  --radius-md: 3px;
  --radius-lg: 4px;
  --radius-xl: 6px;
  --radius-2xl: 10px;
  --radius-full: 9999px;
  --radius-circle: 50%;

  /* Typography */
  --font-sans: "TWK Lausanne", sans-serif;
  --font-mono: "Geist Mono", monospace;
  --font-weight-normal: 400;
  --font-weight-emphasis: 700;
  --font-weight-strong: 700;
  --font-feature-tabular-numerals: "tnum";
}

.dark {
  /* Surfaces */
  --surface-primary: #000000;
  --surface-secondary: #0c0c0c;
  --surface-control: #191917;

  /* Borders */
  --border-primary: #333333;
  --border-primary-hover: #444444;
  --border-secondary: #555555;
  --border-secondary-hover: #888888;
  --border-divider: #222222;
  --border-divider-hover: #333333;
  --border-divider-strong: #444444;

  /* Text */
  --text-primary: #eeeeee;
  --text-secondary: #aaaaaa;
  --text-tertiary: #777777;
  --text-dim: #777777;
  --text-positive: #3cc981;
  --text-danger: #ffa2a2;
  --text-warning: #ffb86a;

  /* Interaction fills */
  --hover-bg: #272727;
  --active-bg: #2e2e2e;
  --hover-bg-secondary: #424242;
  --active-bg-secondary: #484848;
  --disabled-bg: #161616;

  /* Accent and focus */
  --accent-disabled: color-mix(in srgb, var(--accent) 35%, var(--surface-primary));
  --accent-disabled-foreground: color-mix(in srgb, var(--accent) 65%, white);
  --accent-subtle: color-mix(in srgb, var(--accent) 22%, var(--surface-primary));

  /* Danger and warning */
  --danger-hover: #f96a75;
  --danger-disabled: #6b3135;
  --danger-disabled-foreground: #d0646c;
  --danger-ring: #c10007;
  --warning-hover: #ff7b1f;
  --warning-subtle: #7e2a0c;

  /* Inverse button and pricing */
  --button-inverse-bg: #ffffff;
  --button-inverse-text: #000000;
  --button-inverse-hover: #eeeeee;
  --text-plan-free: #858582;
  --text-plan-plus: #68a5df;
  --text-plan-pro: #d4a65a;
  --text-plan-ultra: #b48ae6;
  --text-plan-price-free: #00c987;

  /* Positive and negative */
  --positive-subtle: #142a21;
  --negative-subtle: #2e171c;

  /* Accent palette */
  --indigo-subtle: #312c85;
  --purple-subtle: #59168b;
}

/* Base rules */
*, ::before, ::after { box-sizing: border-box; }
body {
  background: var(--surface-primary);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-weight: var(--font-weight-normal);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
:focus-visible { outline: var(--border-width) solid var(--ring-primary); outline-offset: calc(var(--border-width) * -1); }
[aria-invalid="true"] { border-color: var(--danger); box-shadow: 0 0 0 3px var(--danger-ring); }
[aria-invalid="true"]:focus-visible { outline: none; }
::selection { background: color-mix(in srgb, var(--accent) 30%, transparent); }
html { scrollbar-width: thin; scrollbar-color: var(--text-secondary) var(--surface-primary); }
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
}

/* Buttons: six variants (default, secondary, inverse, accent, danger, ghost) and sizes. */
.button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border: var(--border-width) solid transparent;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: var(--font-weight-normal);
  line-height: 16px;
  white-space: nowrap;
  user-select: none;
  cursor: pointer;
  transition: color 150ms, background-color 150ms, border-color 150ms;
}
.button svg { flex-shrink: 0; width: 14px; height: 14px; pointer-events: none; }
.button:focus-visible { border-color: var(--ring-primary); outline: none; }
.button:disabled {
  pointer-events: none;
  border-color: transparent;
  background: var(--disabled-bg);
  color: var(--text-tertiary);
}

/* Sizes: sm 24px / 8px / 12px, default 28px / 10px / 14px, lg 32px / 12px / 14px, icon squares. */
.button-sm { gap: 4px; height: 24px; padding: 0 8px; font-size: 12px; line-height: 14px; }
.button-lg { height: 32px; padding: 0 12px; }
.button-lg svg { width: 16px; height: 16px; }
.button-icon-sm, .button-icon, .button-icon-lg { padding: 0; }
.button-icon-sm { width: 24px; height: 24px; }
.button-icon { width: 28px; height: 28px; }
.button-icon-lg { width: 32px; height: 32px; }

.button-default { border-color: var(--border-primary); background: var(--surface-primary); color: var(--text-primary); }
.button-default:hover, .button-default:active, .button-default[aria-expanded="true"] { border-color: var(--border-primary-hover); background: var(--hover-bg-subtle); }

.button-secondary { border-color: var(--border-secondary); background: var(--surface-secondary); color: var(--text-primary); }
.button-secondary:hover, .button-secondary:active, .button-secondary[aria-expanded="true"] { border-color: var(--border-secondary-hover); }

.button-inverse { border-color: var(--button-inverse-bg); background: var(--button-inverse-bg); color: var(--button-inverse-text); }
.button-inverse:hover, .button-inverse:active { border-color: var(--text-primary); background: transparent; color: var(--text-primary); }

.button-accent { background: var(--accent); color: var(--text-inverse); }
.button-accent:hover { background: var(--accent-hover); }
.button-accent:active { background: var(--accent-active); }
.button-accent:disabled { background: var(--accent-disabled); color: var(--accent-disabled-foreground); }

.button-danger { background: var(--danger); color: var(--danger-foreground); }
.button-danger:hover, .button-danger:active { background: var(--danger-hover); }
.button-danger:disabled { background: var(--danger-disabled); color: var(--danger-disabled-foreground); }

.button-ghost { background: transparent; color: var(--text-primary); }
.button-ghost:hover { background: var(--hover-bg); }
.button-ghost:active, .button-ghost[aria-expanded="true"] { background: var(--active-bg); }

/* ORDER BOOK: WEBSITE (LANDING PAGE) STYLE. Use for every order book on the website. Never use the
   platform (flat) style here. */
/* Order book. Markup: .order-book > [data-book-side="ask" | "bid"] > row, where each row holds
   .book-bar (the depth bar, width set from the running total), .book-price, .book-size and .book-total.
   Asks are listed bottom-up (nearest the spread last). */
.order-book { --order-book-negative: #ffacbf; } /* light theme: the original order-book ask colour */
.dark .order-book { --order-book-negative: var(--negative); }
.order-book [data-book-side] > * { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: center; height: 24px; padding: 0 12px; font-feature-settings: var(--font-feature-tabular-numerals); }
.order-book .book-price, .order-book .book-size, .order-book .book-total { position: relative; }
.order-book .book-size, .order-book .book-total { text-align: right; }
.order-book .book-bar { position: absolute; top: 1px; bottom: 1px; right: 0; border: var(--border-width) solid; transition: width 300ms; } /* square corners; 2px gap between bars */
.order-book [data-book-side="bid"] .book-bar { border-color: var(--positive); }
.order-book [data-book-side="ask"] .book-bar { border-color: var(--order-book-negative); }
.order-book .book-price { color: var(--text-secondary); }
.order-book .book-size { color: var(--text-primary); }
.order-book .book-total { color: var(--text-primary); opacity: 0.45; }
.order-book .book-mid { color: var(--text-positive); }
/* Buy / sell ratio under the book: subtle fills paired with their text tokens. */
.book-ratio-bid { background: var(--positive-subtle); color: var(--text-positive); }
.book-ratio-ask { background: var(--negative-subtle); color: var(--text-negative); }
/* Landing page: gradient from the subtle colour at the inner (anchored) end to the full colour at the tip. */
.order-book [data-book-side="bid"] .book-bar { background: linear-gradient(to left, var(--positive-subtle), var(--positive)); }
.order-book [data-book-side="ask"] .book-bar { background: linear-gradient(to left, var(--negative-subtle), var(--order-book-negative)); }
/* The book fades to transparent over its last 28%. */
.order-book { mask-image: linear-gradient(to bottom, #000 72%, transparent); }
```
