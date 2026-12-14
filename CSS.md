# CSS

The Aeris design system: every token name, its value in both themes, and the rules for using them.
This file is the specification. It is written so any implementation can follow it exactly: this
website (CSS and Tailwind), the native desktop app (Rust), or any other framework.

The website implements it in `src/app/globals.css`, section 1b ("Design tokens and base rules").
When this file and the CSS disagree, this file wins: fix the CSS. Change both in the same commit.

## Changing the design system

- Values the user supplies are the source of truth. Apply them exactly as given, keeping token
  names and values; don't rewrite or supplement them.
- Update this file and `src/app/globals.css` section 1b together, in the same change.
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
12. **Positive and negative colors.** Set `positive` and `negative` once for charts, depth bars and status fills.
    The text tokens `text-positive` and `text-negative` reference those same colors.
    Danger actions and errors use `negative`.
13. **Buy and sell are actions, not data.** A market buy is the `accent` button and a market sell
    is the `danger` button.
14. **`surface-backdrop` is native-only.** It paints the desktop workspace gaps between panels. No
    website CSS, component, inline style or configuration may reference it.
15. **Motion.** Color changes transition over 150ms. With `prefers-reduced-motion: reduce`, all
    transitions are effectively instant.

## Tokens

### Surfaces

| Token | Light | Dark | Use |
|---|---|---|---|
| `--surface-primary` | `#ffffff` | `#000000` | Page background. Pricing cards, inputs' page, inner tiles inside secondary cards. |
| `--surface-secondary` | `#eeeeee` | `#0c0c0c` | Raised cards (bento, provider, link cards), panels, secondary buttons. |
| `--surface-control` | `#f5f6f7` | `#191917` | Active segment of a segmented control (billing switch, theme switch). |
| `--surface-backdrop` | `#e5e5e5` | `#262626` | Native desktop only: the workspace gaps between panels. Never used by the website. |

### Borders

| Token | Light | Dark | Use |
|---|---|---|---|
| `--border-width` | `1px` | `1px` | Every border. Always 1px. |
| `--border-primary` | `#c3c3c3` | `#333333` | Edge of anything on `surface-primary`: pricing cards, default buttons, segmented controls. |
| `--border-primary-hover` | `#9b9b9b` | `#444444` | Hover / open state of a `border-primary` edge. Always stronger than rest. |
| `--border-secondary` | `#c3c3c3` | `#555555` | Edge of anything on `surface-secondary`: secondary buttons, link cards. |
| `--border-secondary-hover` | `#8a8a8a` | `#888888` | Hover / open state of a `border-secondary` edge. |
| `--border-divider` | `#dddddd` | `#222222` | Hairline rules: header and footer rules, list rows, FAQ rows, bento card edges. |
| `--border-divider-hover` | `#b8b8b8` | `#333333` | Hover state of a `border-divider` edge (bento cards). |
| `--border-divider-strong` | `#c3c3c3` | `#444444` | Stronger rule inside a card (the pricing card's count row). |

### Text

| Token | Light | Dark | Use |
|---|---|---|---|
| `--text-primary` | `#262521` | `#eeeeee` | Headings, body copy, labels, prices. Never pure black or white. |
| `--text-secondary` | `#707776` | `#aaaaaa` | Descriptions, captions, supporting copy. |
| `--text-tertiary` | `#999999` | `#777777` | Icons beside text, axis labels, disabled text. |
| `--text-dim` | `#8d9092` | `#777777` | Small labels and inactive controls (unselected segments, dates, bylines). |
| `--text-default` | `#262521` | `#c1c1c1` | Native app content text only. Website copy uses `text-primary`. |
| `--text-inverse` | `#ffffff` | `#ffffff` | Text on `accent` fills. |
| `--text-positive` | `var(--positive)` | `var(--positive)` | Gains, positive KPIs, success chips. |
| `--text-negative` | `var(--negative)` | `var(--negative)` | Losses. |
| `--text-danger` | `var(--text-negative)` | `var(--text-negative)` | Error text. |
| `--text-warning` | `#ff6900` | `#ffb86a` | Warning text. |

### Interaction fills

| Token | Light | Dark | Use |
|---|---|---|---|
| `--hover-bg` | `#f2f2f2` | `#272727` | Hover fill of ghost buttons, menu rows and nav links on `surface-primary`. |
| `--active-bg` | `#ebebeb` | `#2e2e2e` | Pressed / open fill of the same. |
| `--hover-bg-subtle` | `color-mix(in srgb, var(--hover-bg) 50%, var(--surface-primary))` | `color-mix(in srgb, var(--hover-bg) 50%, var(--surface-primary))` | Hover / press fill of the `default` button. Lighter than `hover-bg` so the hover border stays dominant. |
| `--hover-bg-secondary` | `#dcdcdc` | `#262626` | Hover fill of rows on `surface-secondary` layers (menus). |
| `--active-bg-secondary` | `#d0d0d0` | `#303030` | Pressed / open fill of the same. |
| `--hover-bg-secondary-subtle` | `color-mix(in srgb, var(--hover-bg-secondary) 50%, var(--surface-secondary))` | `color-mix(in srgb, var(--hover-bg-secondary) 50%, var(--surface-secondary))` | Hover / press fill of the `secondary` button. Subtler than `hover-bg-secondary` so the hover border stays dominant. |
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
| `--text-plan-price-free` | `var(--text-positive)` | `var(--text-positive)` | The `$0` price. |

### Positive and negative

| Token | Light | Dark | Use |
|---|---|---|---|
| `--positive` | `#089981` | `#089981` | Positive. |
| `--positive-subtle` | `color-mix(in srgb, var(--positive) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--positive) 20%, var(--surface-primary))` | Success and gain backgrounds. |
| `--negative` | `#F7525F` | `#F7525F` | Negative. |
| `--negative-subtle` | `color-mix(in srgb, var(--negative) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--negative) 20%, var(--surface-primary))` | Error and loss backgrounds. |

### Accent palette

| Token | Light | Dark | Use |
|---|---|---|---|
| `--indigo` | `#615fff` | `#615fff` | Feature tone. |
| `--indigo-subtle` | `color-mix(in srgb, var(--indigo) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--indigo) 20%, var(--surface-primary))` |  |
| `--purple` | `#ad46ff` | `#ad46ff` | Feature tone. |
| `--purple-subtle` | `color-mix(in srgb, var(--purple) 12%, var(--surface-primary))` | `color-mix(in srgb, var(--purple) 20%, var(--surface-primary))` |  |

### Native neutral fill

| Token | Light | Dark | Use |
|---|---|---|---|
| `--button-fill` | `#161616` | `#d6d6d6` | Native platform neutral fill. Not one of the six button variants; the website does not use it. |
| `--button-fill-hover` | `#2e2e2e` | `#c2c2c2` |  |
| `--button-fill-active` | `#454545` | `#adadad` |  |
| `--button-fill-foreground` | `#eeeeee` | `#282828` |  |
| `--button-fill-subtle` | `#f2f2f2` | `#1d1d1d` |  |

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
| `--radius-2xl` | `10px` | Hero product frame. |
| `--radius-full` | `9999px` | Pills, toggle tracks, and track tabs (the track and each tab). |
| `--radius-circle` | `50%` | Dots, avatars, round icons. |

## Buttons

Six variants, and no others. All share: `border-width` border, `radius-df` corners, a 150ms color
transition, no shadow, `ring-primary` border on keyboard focus. A disabled button has a transparent
border, `disabled-bg` fill and `text-tertiary` text, and ignores the pointer (accent and danger use
their own disabled tokens, below).

| Variant | Rest | Hover | Press / open | Disabled | Use for |
|---|---|---|---|---|---|
| `default` | `surface-primary` fill, `border-primary` border, `text-primary` text | border `border-primary-hover`, fill `hover-bg-subtle` | border `border-primary-hover`, fill `hover-bg-subtle` | shared disabled | Normal actions |
| `secondary` | `surface-secondary` fill, `border-secondary` border, `text-primary` text | border `border-secondary-hover`, fill `hover-bg-secondary-subtle` | border `border-secondary-hover`, fill `hover-bg-secondary-subtle` | shared disabled | Secondary actions such as Sign in, selected tabs |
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
4px padding at `radius-df`; the selected segment is `surface-control` with `text-primary` text, the
others `text-dim`, turning `text-primary` on hover.

## Order book and footprint

The order book and the footprint chart are built the same way. They share one bar configuration and
the same text token. Only sizing differs (see "What may differ"). This covers every order book (the
panel and the chart indicator) and every footprint chart in the platform. The website's order
books are hard-coded in the website and are not part of this system.

There are no order book or footprint tokens. Every part uses an existing token, chosen per theme
where noted.

### Shared bars

Buy volume uses the bid bar, sell volume uses the ask bar: order book bids and footprint buy cells
are drawn identically, and so are order book asks and footprint sell cells.

| Part | Light | Dark |
|---|---|---|
| Bid / buy bar | `positive` | `positive` |
| Ask / sell bar | `negative` | `negative` |
| Number on a bar | `text-primary` | `text-primary` |

Use a flat fill of the side color at 0.6 opacity with no border and no gradient.
Keep square corners, a 2px row gap and full opacity on volume numbers. Candlesticks remain solid.

| Chart | Text |
|---|---|
| Order book | Price, size and total use `text-primary` at full opacity. Mid price uses `text-positive`. |
| Footprint | `text-primary` for every number (buy and sell volumes, price labels). No other text token and no opacity |

### What may differ

Row height, bar length scale, padding, font size and where a bar is anchored (the order book anchors
bars on the right edge; the footprint anchors buy and sell bars on either side of the price's centre
line). Nothing else: colours, opacity, corners, gaps and text tokens stay as above.

## Alerts and tags

Apply `.status-tint` with the matching text token and set `--status-fill` to the corresponding
`-subtle` token. Keep text and icons at full opacity, with no border. Use the `-subtle` token
directly as the fill (12% of the tone color mixed with the primary surface in light mode and 20%
in dark mode). The buy/sell ratio strip under the order book uses the same fill treatment.

## Base rules

- `box-sizing: border-box` everywhere.
- Page background `surface-primary`, antialiased.
- Focus: `:focus-visible` draws a 1px `ring-primary` outline inset by 1px.
- Text selection: `accent` at 30% opacity.
- Unstyled form fields: `border-secondary` border on `surface-secondary`, placeholder
  `text-secondary`, `ring-primary` focus. The website's styled fields (`.af-field`) sit on
  `surface-primary` with a `border-primary` edge at `radius-df`.
- Scrollbars: thin, `text-secondary` thumb on a `surface-primary` track, `radius-full` thumb.

## Where this is implemented

| Place | What it holds |
|---|---|
| `src/app/globals.css`, section 1b | Every token above, the base rules, and the `.button-*` plain-CSS button classes |
| `src/app/globals.css`, `@theme` | Tailwind names for the tokens (`bg-surface-secondary`, `border-border-primary`, …) |
| `src/components/ui/button.tsx` | The six button variants for React |
| `infra/lib/auth_branding.ts` | Reads the tokens from `globals.css` to brand the hosted sign-in pages |
| `src/lib/site_colors.ts` | Reads `surface-primary` for the browser theme color |
