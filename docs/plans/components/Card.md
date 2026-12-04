---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=232-1780&m=dev
facts_complete: true
open_questions: 0
---

# Card — Airbnb UI Kit

## 1. Request and applied rules

- Requested work: Update Card component to match Airbnb Figma design (node 232:1780)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01–R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node: Gk7qj7N2Z6udi4cayuraA0 / 232:1780 (Cards section, 6 variants)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Card role | Figma: "A card displays information and actions on a single topic in a compact and visually appealing format" | Surface container with optional image, header, content, footer sections | Confirmed |
| 6 variants | Different sizes and content layouts | Single flexible Card with composable slots | Confirmed — one component |
| Clickable area | Cards contain actionable content (Reserve button, links) | Card itself is not a button; actions are inside | Confirmed |
| Keyboard/focus | Focus state shown in Figma | :focus-visible ring | Confirmed |

## 3. Existing components and change scope

- **Card** (`src/components/Card/`): Existing starter is a basic surface div. Needs complete redesign for Airbnb.
- **Files to change:**
  - `src/components/Card/Card.tsx` — add image, header, content, footer slots
  - `src/components/Card/Card.css` — Airbnb styling (white bg, shadow, rounded corners)
  - `src/components/Card/Card.stories.tsx` — 6 stories matching Figma variants
  - `src/components/Card/Card.figma.tsx` — update Figma URL

## 4. Nested parts

No nested Figma component instances that map to existing kit components. The Card instances in Figma are all the same component at different content configurations.

| Figma instance | Original component/set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | none — single Card with composable content | confirmed |

## 5. Figma states and sizes

### 6 Card variants

| # | Node | Size | Description |
|---|---|---|---|
| 1 | 238:2550 | 303×387 | Standard listing: image + heart + dots + title + subtitle + dates + price |
| 2 | 238:2549 | 324×429 | Superhost listing: image + "Superhost" badge + heart + dots + title + rating + description + bed + dates + price (strikethrough) |
| 3 | 238:2551 | 327×289 | Compact with close: image + × button + heart + dots + title + rating + price + dates |
| 4 | 238:2546 | 319×268 | Minimal room: image + room name + bed count |
| 5 | 238:2547 | 373×532 | Booking card: price + rating + date table + Reserve button + itemized costs |
| 6 | 238:2548 | 477×509 | Price details: small image + property info + aircovers + itemized price list |

### Common design tokens

| Element | Figma value | Token |
|---|---|---|
| Card background | #FFFFFF | --color-bg |
| Card border radius | ~12px | --radius-lg |
| Card shadow | 0 6px 16px rgba(0,0,0,0.12) | Elevation 03 |
| Image area bg | #B0B0B0 (neutral-06) | placeholder gray |
| Heart icon | outline, white stroke on image | inline SVG |
| Close button (×) | white circle, dark × | inline SVG |
| Superhost badge | white bg, dark text, rounded | --color-bg + --color-text |
| Pagination dots | white, 5 dots | inline |
| Star icon | filled dark star | inline SVG |
| Discount text | #008A05 (discounts) | --color-success |
| Primary button | #FF385C | --color-primary |

## 6. Color and token mapping

| Element | Figma value | Primitive | Semantic role |
|---|---|---|---|
| Card bg | #FFFFFF | shade-01 | --color-bg |
| Card text | #222222 | shade-02 | --color-text |
| Card subtitle | #717171 | neutral-07 | --color-text-secondary |
| Card border/divider | #DDDDDD | neutral-03 | --color-border |
| Image placeholder | #B0B0B0 | neutral-06 | primitive |
| Heart icon stroke | #FFFFFF | shade-01 | --color-bg |
| Discount price | #008A05 | discounts | --color-success |
| Reserve button | #FF385C | primary-02 | --color-primary |
| Shadow | rgba(0,0,0,0.12) | — | synthesized |

## 7. Icons and assets

| Asset | Source | Size/color | Shown in | Confirmed |
|---|---|---|---|---|
| Heart outline | Inline SVG | 24×24, white stroke | All image cards | Yes |
| Close × | Inline SVG | 24×24, dark on white circle | Card 3 | Yes |
| Star filled | Inline SVG | 16×16, dark | Cards 2,3,5,6 | Yes |
| Pagination dots | CSS circles | 6px white | Cards 1,2,3 | Yes |
| Superhost badge | Text in white rounded rect | — | Card 2 | Yes |
| Aircove logo | Text "aircover" with red "air" | — | Card 6 | Yes — text only |

## 8. Public API

### Card

| Prop | Basis | Default | Values | Notes |
|---|---|---|---|---|
| imageSrc | Figma image area | — | string | Image URL; shows placeholder gray if absent |
| imageAlt | Accessibility | "" | string | Alt text for image |
| badge | Figma Superhost/close | — | "superhost" \| "close" | Top-left badge |
| favorite | Figma heart icon | false | boolean | Shows heart icon top-right |
| onFavorite | Heart click | — | () => void | Callback |
| pagination | Figma dots | 0 | number | Number of dots (0 = none) |
| title | Card title | — | ReactNode | Main heading |
| subtitle | Card subtitle | — | ReactNode | Secondary text |
| rating | Star rating | — | { value: number; count?: number } | Star + number |
| children | Card body content | — | ReactNode | Flexible content area |
| footer | Card footer | — | ReactNode | Bottom section (price, button, etc.) |
| variant | Layout style | "default" | "default" \| "horizontal" \| "booking" | Controls internal layout |

## 9. Q&A and user decisions

No open questions — all decisions made from Figma facts.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Card renders with white bg, shadow, rounded corners | Matches Figma | Storybook visual | |
| Image area shows placeholder gray | #B0B0B0 | Storybook visual | |
| Heart icon appears when favorite=true | Top-right of image | Storybook visual | |
| Superhost badge appears | Top-left of image | Storybook visual | |
| Close button appears | Top-left of image | Storybook visual | |
| Pagination dots render | Bottom of image | Storybook visual | |
| 6 stories match Figma variants | Visual comparison | Storybook Matrix | |
| pnpm typecheck | No errors | CLI | |
| pnpm ai:check Card | Pass | CLI | |
| pnpm ai:verify Card | Pass | CLI | |

Required commands: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Approved revision: pending
