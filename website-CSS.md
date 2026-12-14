# Website CSS

The Aeris design system for the **Website (website and landing pages)** only: every token it uses, its value in both themes, and the rules for using them. Everything in this file applies to the website. Do not use it for the platform: the platform has its own file, `platform-CSS.md`.

This file follows `CSS.md`, the shared specification. When `CSS.md` changes, update this file and its CSS to match.

## Changing the design system

- Values the user supplies are the source of truth. Apply them exactly as given, keeping token
  names and values; don't rewrite or supplement them.
- Change `CSS.md` first, then update this file and the CSS at the end of it to match.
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
- **References** such as `var(--primary)` mean "the current value of that token in the same theme".

## Rules

1. **Use tokens, never literal values.** No hard-coded color, alpha tint, radius, border width or
   font in UI code, inline styles or configuration. If a state has no token, add the token here
   first, then implement it.
2. **Don't invent or rename tokens** outside this file.
3. **Surfaces pair with their own borders.** Anything on `surface-primary` and all hairline rules,
   dividers, and list rows use `border-primary`; anything on `surface-secondary` uses
   `border-secondary`.
4. **Hover makes a border stronger, never weaker.** In both themes, every `-hover` border token is
   higher contrast against its surface than the rest token. Hover never removes a border.
5. **Press and active states** reuse the hover border with `active-bg` (or `active-bg-secondary` on
   `surface-secondary`).
6. **Focus.** Keyboard focus turns the control's 1px border (or a 1px inset outline when there is no
   border) `ring-primary`. No glow, no thicker ring.
7. **No shadows** on cards, buttons, menus or dialogs.
8. **Borders are always `border-width` (1px).**
9. **Cards.** Bento and provider cards sit on `surface-secondary` with a `border-primary` edge that
   turns `border-primary-hover` on hover. Visuals inside them (charts, tiles, chips, inner buttons)
   sit on `surface-primary` so they don't blend into the card. Link cards sit on
   `surface-secondary` with a `border-secondary` edge that turns `border-secondary-hover` on hover.
   Pricing cards sit on `surface-primary` with a `border-primary` edge and no corner radius.
10. **Text roles.** `text-primary` for content, `text-secondary` for supporting copy, `text-tertiary`
    for icons and disabled text, `text-dim` for small labels. The light theme's `text-primary` is
    a dark charcoal, not pure black; the dark theme's is `#eeeeee`, not pure white.
11. **Pair fills with their text token:** `primary` with `text-inverse`, `danger` with
    `danger-foreground`, `positive-subtle` with `text-positive`, `negative-subtle` with
    `text-negative`.
12. **Positive and negative colors.** Set `positive` and `negative` once for charts, depth bars and status fills.
    The text tokens `text-positive` and `text-negative` reference those same colors.
    Danger actions and errors use `negative`.
13. **Buy and sell are actions, not data.** A market buy is the `primary` button and a market sell
    is the `danger` button.
14. **Native-only tokens are not part of the website.** `surface-backdrop`, `text-default` and the
    `button-fill*` tokens belong to the desktop app and are left out of this file. Never reference them.
15. **Motion.** Color changes transition over 150ms. With `prefers-reduced-motion: reduce`, all
    transitions are effectively instant.

## Tokens

### Surfaces

| Token | Light | Dark | Use |
|---|---|---|---|
| `--surface-primary` | `#ffffff` | `#000000` | Page background. Pricing cards, inputs' page, inner tiles inside secondary cards. |
| `--surface-secondary` | `#eeeeee` | `#1c1c1c` | Raised cards (bento, provider, link cards), panels, secondary buttons. |
| `--surface-control` | `#f5f6f7` | `#191917` | Active segment of a segmented control (billing switch, theme switch). |

### Borders

| Token | Light | Dark | Use |
|---|---|---|---|
| `--border-width` | `1px` | `1px` | Every border. Always 1px. |
| `--border-primary` | `#c3c3c3` | `#333333` | Edge of anything on `surface-primary` (pricing cards, default buttons, segmented controls) and all hairline dividers and list rows. |
| `--border-primary-hover` | `#9b9b9b` | `#444444` | Hover / open state of a `border-primary` edge. Always stronger than rest. |
| `--border-secondary` | `#c3c3c3` | `#555555` | Edge of anything on `surface-secondary`: secondary buttons, link cards. |
| `--border-secondary-hover` | `#8a8a8a` | `#888888` | Hover / open state of a `border-secondary` edge. |

### Text

| Token | Light | Dark | Use |
|---|---|---|---|
| `--text-primary` | `#262521` | `#eeeeee` | Headings, body copy, labels, prices: all website copy. Never pure black or white. |
| `--text-secondary` | `#707776` | `#aaaaaa` | Descriptions, captions, supporting copy. |
| `--text-tertiary` | `#999999` | `#777777` | Icons beside text, axis labels, disabled text. |
| `--text-dim` | `#8d9092` | `#777777` | Small labels and inactive controls (unselected segments, dates, bylines). |
| `--text-inverse` | `#ffffff` | `#ffffff` | Text on `primary` fills. |
| `--text-positive` | `var(--positive)` | `var(--positive)` | Gains, positive KPIs, success chips. |
| `--text-negative` | `var(--negative)` | `var(--negative)` | Losses. |
| `--text-danger` | `var(--text-negative)` | `var(--text-negative)` | Error text. |
| `--text-warning` | `#ff6900` | `#ffb86a` | Warning text. |

### Interaction fills

| Token | Light | Dark | Use |
|---|---|---|---|
| `--hover-bg` | `#f2f2f2` | `#272727` | Hover fill of buttons, tabs, menu rows and nav links on `surface-primary`. |
| `--active-bg` | `#ebebeb` | `#2e2e2e` | Active / pressed / open fill of the same. |
| `--hover-bg-secondary` | `#dcdcdc` | `#262626` | Hover fill of controls and rows on `surface-secondary`. |
| `--active-bg-secondary` | `#d0d0d0` | `#303030` | Active / pressed / open fill of the same. |
| `--disabled-bg` | `#f0f0f0` | `#1e1e1e` | Fill of disabled inputs and controls. |

### Primary and focus

| Token | Light | Dark | Use |
|---|---|---|---|
| `--primary` | `#0066ff` | `#0066ff` | Brand blue: primary buttons, links, highlights. |
| `--primary-hover` | `color-mix(in srgb, var(--primary) 80%, transparent)` | `color-mix(in srgb, var(--primary) 80%, transparent)` | Hover fill of primary buttons; link hover. |
| `--primary-active` | `#0050b2` | `#0050b2` | Pressed fill of primary buttons; link press. |
| `--primary-disabled` | `color-mix(in srgb, var(--primary) 30%, var(--surface-primary))` | `color-mix(in srgb, var(--primary) 35%, var(--surface-primary))` | Disabled primary fill. |
| `--primary-disabled-foreground` | `color-mix(in srgb, var(--primary) 65%, var(--surface-primary))` | `color-mix(in srgb, var(--primary) 65%, white)` | Text on a disabled primary fill. |
| `--primary-subtle` | `color-mix(in srgb, var(--primary) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--primary) 22%, var(--surface-primary))` | Faint primary tint behind primary content. |
| `--ring-primary` | `var(--primary)` | `var(--primary)` | Keyboard focus. Every focused control's border (or 1px outline) turns this color. |

### Danger and warning

| Token | Light | Dark | Use |
|---|---|---|---|
| `--danger` | `var(--negative)` | `var(--negative)` | Danger button fill, invalid-field border. |
| `--danger-hover` | `color-mix(in srgb, var(--danger) 90%, black)` | `color-mix(in srgb, var(--danger) 85%, white)` | Danger button hover (darker in light, lighter in dark). |
| `--danger-disabled` | `color-mix(in srgb, var(--danger) 25%, var(--surface-primary))` | `color-mix(in srgb, var(--danger) 35%, var(--surface-primary))` | Disabled danger fill. |
| `--danger-disabled-foreground` | `color-mix(in srgb, var(--danger) 65%, var(--surface-primary))` | `color-mix(in srgb, var(--danger) 70%, var(--surface-primary))` | Text on a disabled danger fill. |
| `--danger-ring` | `color-mix(in srgb, var(--danger) 25%, var(--surface-primary))` | `color-mix(in srgb, var(--danger) 45%, var(--surface-primary))` | 3px halo around an invalid field. |
| `--danger-foreground` | `#ffffff` | `#ffffff` | Text on a danger fill. |
| `--warning` | `#ff6900` | `#ff6900` | Flatten action and warning fills. |
| `--warning-hover` | `#e05c00` | `#ff7b1f` | Hover of a warning fill. |
| `--warning-foreground` | `#ffffff` | `#ffffff` | Text on a warning fill. |
| `--warning-subtle` | `color-mix(in srgb, var(--warning) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--warning) 20%, var(--surface-primary))` | Warning callout background. |

### Inverse button

| Token | Light | Dark | Use |
|---|---|---|---|
| `--button-inverse-bg` | `#0b110d` | `#ffffff` | Inverse button fill: the other theme's primary surface. |
| `--button-inverse-text` | `#ffffff` | `#000000` | Text on the inverse fill. |
| `--button-inverse-hover` | `#252d2b` | `#eeeeee` | Reserved. The inverse button goes hollow on hover instead (see Buttons). |

### Tones

Color tokens that resolve into text, badges, or tier labels (for example, pricing tiers resolve to these tokens and `$0` prices resolve to `--text-positive`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tone-stone` | `#6b6b68` | `#858582` | Neutral stone tone. |
| `--tone-blue` | `#1f6fc1` | `#68a5df` | Blue tone. |
| `--tone-gold` | `#9a6200` | `#d4a65a` | Warm gold tone. |
| `--tone-violet` | `#7a3fc4` | `#b48ae6` | Violet tone. |

### Positive and negative

| Token | Light | Dark | Use |
|---|---|---|---|
| `--positive` | `#089981` | `#089981` | Positive. |
| `--positive-subtle` | `color-mix(in srgb, var(--positive) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--positive) 20%, var(--surface-primary))` | Success and gain backgrounds. |
| `--negative` | `#F7525F` | `#F7525F` | Negative. |
| `--negative-subtle` | `color-mix(in srgb, var(--negative) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--negative) 20%, var(--surface-primary))` | Error and loss backgrounds. |

### Feature palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--indigo` | `#615fff` | `#615fff` | Feature tone. |
| `--indigo-subtle` | `color-mix(in srgb, var(--indigo) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--indigo) 20%, var(--surface-primary))` |  |
| `--purple` | `#ad46ff` | `#ad46ff` | Feature tone. |
| `--purple-subtle` | `color-mix(in srgb, var(--purple) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--purple) 20%, var(--surface-primary))` |  |

### Color choices (same in both themes)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--swatch-gray` | `#6b7280` | `#6b7280` |  |
| `--swatch-blue` | `#335cff` | `#335cff` |  |
| `--swatch-orange` | `#ff7a45` | `#ff7a45` |  |
| `--swatch-red` | `var(--negative)` | `var(--negative)` |  |
| `--swatch-green` | `var(--text-positive)` | `var(--text-positive)` |  |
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
| `--radius-df` | `3px` | The default radius. Use it almost everywhere: buttons, inputs, chips, segmented controls, menu rows. |
| `--radius-lg` | `4px` | Inner tiles, chart tiles, inset windows. |
| `--radius-xl` | `6px` | Cards, panels, menus, dialogs, product windows. |
| `--radius-full` | `9999px` | Pills, dots, avatars, toggle tracks, and track tabs (the track and each tab). |

## Buttons

Seven variants, and no others. All share: `border-width` border, `radius-df` corners, a 150ms color
transition, no shadow, `ring-primary` border on keyboard focus. A disabled button keeps its own
variant style at `0.4` opacity and shows a `not-allowed` cursor (`primary`, `primary-hollow`, and
`danger` keep full opacity with a transparent border and use their own disabled tokens, below).

| Variant | Rest | Hover | Press / open | Disabled | Use for |
|---|---|---|---|---|---|
| `default` | `surface-primary` fill, `border-primary` border, `text-primary` text | border `border-primary-hover`, fill `hover-bg` | border `border-primary-hover`, fill `active-bg` | shared disabled | Normal actions |
| `secondary` | `surface-secondary` fill, `border-secondary` border, `text-primary` text | border `border-secondary-hover`, fill `hover-bg-secondary` | border `border-secondary-hover`, fill `active-bg-secondary` | shared disabled | Secondary actions such as Sign in |
| `inverse` | `button-inverse-bg` fill and border, `button-inverse-text` text | hollow: transparent fill, `text-primary` text and border | same as hover | shared disabled | Main calls to action such as Download and plan buttons |
| `primary` | `primary` fill, transparent border, `text-inverse` text | fill `primary-hover` | fill `primary-active` | `primary-disabled` fill, `primary-disabled-foreground` text | Primary calls to action (hero Download), market buy |
| `primary-hollow` | `primary` fill and border, `text-inverse` text | hollow: transparent fill, `primary` text and border | hollow: transparent fill, `primary-active` text and border | `primary-disabled` fill, `primary-disabled-foreground` text | Primary calls to action that go hollow on hover |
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
4px padding at `radius-df`; the selected segment is `surface-control` with `text-primary` text, the
others `text-dim`, turning `text-primary` on hover.

## Alerts and tags

Apply `.status-tint` with the matching text token and set `--status-fill` to the corresponding
`-subtle` token. Keep text and icons at full opacity, with no border. Use the `-subtle` token
directly as the fill (12% of the tone color mixed with the primary surface in light mode and 20%
in dark mode).

## Tooltips

Tooltips are inverse: in light mode they use the dark theme's `surface-primary` (`#000000`) and
`text-primary` (`#eeeeee`); in dark mode they use the light theme's `surface-primary` (`#ffffff`)
and `text-primary` (`#262521`). No border, `radius-df` (`3px`) corners.

## Base rules

- `box-sizing: border-box` everywhere.
- Page background `surface-primary`, antialiased.
- Focus: `:focus-visible` draws a 1px `ring-primary` outline inset by 1px.
- Text selection: `primary` at 30% opacity.
- Unstyled form fields: `border-secondary` border on `surface-secondary`, placeholder
  `text-secondary`, `ring-primary` focus. The website's styled fields (`.af-field`) sit on
  `surface-primary` with a `border-primary` edge at `radius-df`.
- Scrollbars: thin, `text-secondary` thumb on a `surface-primary` track, `radius-full` thumb.

## Where this is implemented

| Place | What it holds |
|---|---|
| `src/app/globals.css`, section 1b | Every token above, the base rules, and the `.button-*` plain-CSS button classes |
| `src/app/globals.css`, `@theme` | Tailwind names for the tokens (`bg-surface-secondary`, `border-border-primary`, …) |
| `src/components/ui/button.tsx` | The seven button variants for React |
| `infra/lib/auth_branding.ts` | Reads the tokens from `globals.css` to brand the hosted sign-in pages |
| `src/lib/site_colors.ts` | Reads `surface-primary` for the browser theme color |

## CSS

The complete website stylesheet: tokens, base rules and buttons. Copy it as is.

```css
/* ======================================================================
   AERIS DESIGN SYSTEM: WEBSITE CSS (website and landing pages only)
   Follows CSS.md. Do not use this file in the desktop app: use the Platform CSS.
   Contents: tokens (without the native-only --surface-backdrop, --text-default and --button-fill*), base rules and buttons.
   The website's order books are hard-coded in the website and are not part of this file.
   ====================================================================== */

:root {
  /* Surfaces */
  --surface-primary: #ffffff;
  --surface-secondary: #eeeeee;
  --surface-control: #f5f6f7;

  /* Borders */
  --border-width: 1px;
  --border-primary: #c3c3c3;
  --border-primary-hover: #9b9b9b;
  --border-secondary: #c3c3c3;
  --border-secondary-hover: #8a8a8a;

  /* Text */
  --text-primary: #262521;
  --text-secondary: #707776;
  --text-tertiary: #999999;
  --text-dim: #8d9092;
  --text-inverse: #ffffff;
  --text-positive: var(--positive);
  --text-negative: var(--negative);
  --text-danger: var(--text-negative);
  --text-warning: #ff6900;

  /* Interaction fills */
  --hover-bg: #f2f2f2;
  --active-bg: #ebebeb;
  --hover-bg-secondary: #dcdcdc;
  --active-bg-secondary: #d0d0d0;
  --disabled-bg: #f0f0f0;

  /* Primary and focus */
  --primary: #0066ff;
  --primary-hover: color-mix(in srgb, var(--primary) 80%, transparent);
  --primary-active: #0050b2;
  --primary-disabled: color-mix(in srgb, var(--primary) 30%, var(--surface-primary));
  --primary-disabled-foreground: color-mix(in srgb, var(--primary) 65%, var(--surface-primary));
  --primary-subtle: color-mix(in srgb, var(--primary) 12%, var(--surface-primary));
  --ring-primary: var(--primary);

  /* Danger and warning */
  --danger: var(--negative);
  --danger-hover: color-mix(in srgb, var(--danger) 90%, black);
  --danger-disabled: color-mix(in srgb, var(--danger) 25%, var(--surface-primary));
  --danger-disabled-foreground: color-mix(in srgb, var(--danger) 65%, var(--surface-primary));
  --danger-ring: color-mix(in srgb, var(--danger) 25%, var(--surface-primary));
  --danger-foreground: #ffffff;
  --warning: #ff6900;
  --warning-hover: #e05c00;
  --warning-foreground: #ffffff;
  --warning-subtle: color-mix(in srgb, var(--warning) 12%, var(--surface-primary));

  /* Inverse button */
  --button-inverse-bg: #0b110d;
  --button-inverse-text: #ffffff;
  --button-inverse-hover: #252d2b;

  /* Tones */
  --tone-stone: #6b6b68;
  --tone-blue: #1f6fc1;
  --tone-gold: #9a6200;
  --tone-violet: #7a3fc4;

  /* Positive and negative */
  --positive: #089981;
  --positive-subtle: color-mix(in srgb, var(--positive) 12%, var(--surface-primary));
  --negative: #F7525F;
  --negative-subtle: color-mix(in srgb, var(--negative) 12%, var(--surface-primary));

  /* Feature palette */
  --indigo: #615fff;
  --indigo-subtle: color-mix(in srgb, var(--indigo) 12%, var(--surface-primary));
  --purple: #ad46ff;
  --purple-subtle: color-mix(in srgb, var(--purple) 12%, var(--surface-primary));

  /* Color choices */
  --swatch-gray: #6b7280;
  --swatch-blue: #335cff;
  --swatch-orange: #ff7a45;
  --swatch-red: var(--negative);
  --swatch-green: var(--text-positive);
  --swatch-amber: #f5a623;
  --swatch-violet: #7c4dff;
  --swatch-sky: #45b8f2;
  --swatch-default: var(--swatch-blue);
  --session-plan-level: #f5a623;

  /* Radius */
  --radius-xs: 1px;
  --radius-sm: 2px;
  --radius-df: 3px;
  --radius-lg: 4px;
  --radius-xl: 6px;
  --radius-full: 9999px;
}

.dark {
  /* Surfaces */
  --surface-primary: #000000;
  --surface-secondary: #1c1c1c;
  --surface-control: #191917;

  /* Borders */
  --border-primary: #333333;
  --border-primary-hover: #444444;
  --border-secondary: #555555;
  --border-secondary-hover: #888888;

  /* Text */
  --text-primary: #eeeeee;
  --text-secondary: #aaaaaa;
  --text-tertiary: #777777;
  --text-dim: #777777;
  --text-warning: #ffb86a;

  /* Interaction fills */
  --hover-bg: #272727;
  --active-bg: #2e2e2e;
  --hover-bg-secondary: #262626;
  --active-bg-secondary: #303030;
  --disabled-bg: #1e1e1e;

  /* Primary and focus */
  --primary-disabled: color-mix(in srgb, var(--primary) 35%, var(--surface-primary));
  --primary-disabled-foreground: color-mix(in srgb, var(--primary) 65%, white);
  --primary-subtle: color-mix(in srgb, var(--primary) 22%, var(--surface-primary));

  /* Danger and warning */
  --danger-hover: color-mix(in srgb, var(--danger) 85%, white);
  --danger-disabled: color-mix(in srgb, var(--danger) 35%, var(--surface-primary));
  --danger-disabled-foreground: color-mix(in srgb, var(--danger) 70%, var(--surface-primary));
  --danger-ring: color-mix(in srgb, var(--danger) 45%, var(--surface-primary));
  --warning-hover: #ff7b1f;
  --warning-subtle: color-mix(in srgb, var(--warning) 20%, var(--surface-primary));

  /* Inverse button */
  --button-inverse-bg: #ffffff;
  --button-inverse-text: #000000;
  --button-inverse-hover: #eeeeee;

  /* Tones */
  --tone-stone: #858582;
  --tone-blue: #68a5df;
  --tone-gold: #d4a65a;
  --tone-violet: #b48ae6;

  /* Positive and negative */
  --positive-subtle: color-mix(in srgb, var(--positive) 20%, var(--surface-primary));
  --negative-subtle: color-mix(in srgb, var(--negative) 20%, var(--surface-primary));

  /* Feature palette */
  --indigo-subtle: color-mix(in srgb, var(--indigo) 20%, var(--surface-primary));
  --purple-subtle: color-mix(in srgb, var(--purple) 20%, var(--surface-primary));
}

/* Base rules */
*, ::before, ::after { box-sizing: border-box; }
body {
  background: var(--surface-primary);
  color: var(--text-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
:focus-visible { outline: var(--border-width) solid var(--ring-primary); outline-offset: calc(var(--border-width) * -1); }
[aria-invalid="true"] { border-color: var(--danger); box-shadow: 0 0 0 3px var(--danger-ring); }
[aria-invalid="true"]:focus-visible { outline: none; }
::selection { background: color-mix(in srgb, var(--primary) 30%, transparent); }
html { scrollbar-width: thin; scrollbar-color: var(--text-secondary) var(--surface-primary); }
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; }
}

/* Alerts and tags keep their text at full opacity, with no border. */
.status-tint {
  background-color: var(--status-fill);
}

/* Tooltips: inverse of the current theme's primary surface and primary text, no border, --radius-df. */
.ui-tooltip {
  background-color: #000000;
  color: #eeeeee;
  border: 0;
  border-radius: var(--radius-df);
}
.dark .ui-tooltip {
  background-color: #ffffff;
  color: #262521;
}

/* Buttons: seven variants (default, secondary, inverse, primary, primary-hollow, danger, ghost) and sizes. */
.button {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border: var(--border-width) solid transparent;
  border-radius: var(--radius-df);
  font-size: 14px;
  line-height: 16px;
  white-space: nowrap;
  user-select: none;
  cursor: pointer;
  transition: color 150ms, background-color 150ms, border-color 150ms;
}
.button svg { flex-shrink: 0; width: 14px; height: 14px; pointer-events: none; }
.button:focus-visible { border-color: var(--ring-primary); outline: none; }
.button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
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
.button-default:hover:not(:disabled) { border-color: var(--border-primary-hover); background: var(--hover-bg); }
.button-default:active:not(:disabled), .button-default[aria-expanded="true"]:not(:disabled) { border-color: var(--border-primary-hover); background: var(--active-bg); }

.button-secondary { border-color: var(--border-secondary); background: var(--surface-secondary); color: var(--text-primary); }
.button-secondary:hover:not(:disabled) { border-color: var(--border-secondary-hover); background: var(--hover-bg-secondary); }
.button-secondary:active:not(:disabled), .button-secondary[aria-expanded="true"]:not(:disabled) { border-color: var(--border-secondary-hover); background: var(--active-bg-secondary); }

.button-inverse { border-color: var(--button-inverse-bg); background: var(--button-inverse-bg); color: var(--button-inverse-text); }
.button-inverse:hover:not(:disabled), .button-inverse:active:not(:disabled) { border-color: var(--text-primary); background: transparent; color: var(--text-primary); }

.button-primary { background: var(--primary); color: var(--text-inverse); }
.button-primary:hover:not(:disabled) { background: var(--primary-hover); }
.button-primary:active:not(:disabled) { background: var(--primary-active); }
.button-primary:disabled { opacity: 1; border-color: transparent; background: var(--primary-disabled); color: var(--primary-disabled-foreground); }

.button-primary-hollow { border-color: var(--primary); background: var(--primary); color: var(--text-inverse); }
.button-primary-hollow:hover:not(:disabled) { border-color: var(--primary); background: transparent; color: var(--primary); }
.button-primary-hollow:active:not(:disabled) { border-color: var(--primary-active); background: transparent; color: var(--primary-active); }
.button-primary-hollow:disabled { opacity: 1; border-color: transparent; background: var(--primary-disabled); color: var(--primary-disabled-foreground); }

.button-danger { background: var(--danger); color: var(--danger-foreground); }
.button-danger:hover:not(:disabled), .button-danger:active:not(:disabled) { background: var(--danger-hover); }
.button-danger:disabled { opacity: 1; border-color: transparent; background: var(--danger-disabled); color: var(--danger-disabled-foreground); }

.button-ghost { background: transparent; color: var(--text-primary); }
.button-ghost:hover:not(:disabled) { background: var(--hover-bg); }
.button-ghost:active:not(:disabled), .button-ghost[aria-expanded="true"]:not(:disabled) { background: var(--active-bg); }
```
