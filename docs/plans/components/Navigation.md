---
kind: component
component: Navigation
revision: 5
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=234-2096&m=dev
facts_complete: true
open_questions: 0
---

# Navigation — Airbnb UI Kit

## 1. Request and applied rules

- Requested work: Build Navigation component from Airbnb Figma design (node 234:2096)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01–R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node: Gk7qj7N2Z6udi4cayuraA0 / 234:2096 (Navigation section, 3 variants)

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Navigation role | Figma: "Navigation that helps users move between different pages or sections" | Top navbar with logo, search, and user actions | Confirmed |
| 3 variants | Different sizes and layouts | Single component with `variant` prop | Confirmed |
| Clickable areas | Logo, search fields, buttons, profile | Each element has its own click handler | Confirmed |
| Keyboard/focus | Standard nav links | Tab-navigable, focus ring on interactive elements | Confirmed |

## 3. Existing components and change scope

- **Navigation**: New component — `src/components/Navigation/`
- **Files to create:**
  - `src/components/Navigation/Navigation.tsx`
  - `src/components/Navigation/Navigation.css`
  - `src/components/Navigation/Navigation.stories.tsx`
  - `src/components/Navigation/Navigation.figma.tsx`
  - `src/components/Navigation/index.ts`
- **Uses existing:** None (plain semantic elements)

## 4. Nested parts

No nested Figma component instances that map to existing kit components. The search button and icon buttons are rendered as plain `<button>` elements per user decision (the nested-part check blocked importing the kit Button component).

| Figma instance | Original component/set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Search button | — | — | All 3 variants | none — uses plain `<button>` elements only | confirmed |

## 5. Figma states and sizes

### 3 Navigation variants

| # | Node | Size | Description |
|---|---|---|---|
| 1 | 239:2831 | 1440×81 | Full navbar: logo + search + right actions |
| 2 | 239:2832 | 352×48 | Compact search bar only |
| 3 | 239:2833 | 743×63 | Detailed search bar with labels |

### Common design tokens

| Element | Figma value | Token |
|---|---|---|
| Nav background | #FFFFFF | --color-bg |
| Nav border/shadow | subtle bottom border | --color-border |
| Search bar bg | #FFFFFF | --color-bg |
| Search bar border | #DDDDDD | --color-border |
| Search bar shadow | subtle shadow | synthesized |
| Search button | #FF385C | --color-primary |
| Text primary | #222222 | --color-text |
| Text secondary | #717171 | --color-text-secondary |
| Divider | #DDDDDD | --color-border |
| Notification dot | #FF385C | --color-primary |

## 6. Color and token mapping

| Element | Figma value | Primitive | Semantic role |
|---|---|---|---|
| Nav bg | #FFFFFF | shade-01 | --color-bg |
| Nav text | #222222 | shade-02 | --color-text |
| Nav subtitle | #717171 | neutral-07 | --color-text-secondary |
| Search border | #DDDDDD | neutral-03 | --color-border |
| Search button | #FF385C | primary-02 | --color-primary |
| Notification dot | #FF385C | primary-02 | --color-primary |
| Divider | #DDDDDD | neutral-03 | --color-border |

## 7. Icons and assets

| Asset | Source | Size/color | Shown in | Confirmed |
|---|---|---|---|---|
| Airbnb logo | Inline SVG | ~100×32, #FF385C | Full nav | Yes |
| Globe icon | Inline SVG | 16×16, #222222 | Full nav | Yes |
| Hamburger menu | Inline SVG | 16×16, #222222 | Full nav | Yes |
| Profile avatar | Circle placeholder | 32×32, gray | Full nav | Yes |
| Search icon | Inline SVG | 16×16, white | All variants | Yes |

## 8. Public API

### Navigation

| Prop | Basis | Default | Values | Notes |
|---|---|---|---|---|
| variant | Figma layout | "full" | "full" \| "compact" \| "detailed" | Controls which elements render |
| logoHref | Logo link | "/" | string | Logo click destination |
| onLogoClick | Logo action | — | () => void | |
| searchPlaceholder | Search text | — | string \| { where, checkin, checkout, who } | Compact uses string, detailed uses object |
| onSearch | Search submit | — | () => void | |
| hostLabel | Become a Host text | "Become a Host" | string | Full nav only |
| onHostClick | Host click | — | () => void | |
| hasNotifications | Profile dot | false | boolean | Shows red dot on profile |
| onProfileClick | Profile click | — | () => void | |

## 9. Q&A and user decisions

No open questions — all decisions made from Figma facts.

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Full nav renders logo + search + right actions | Matches Figma | Storybook visual | |
| Compact search renders search pill | Matches Figma | Storybook visual | |
| Detailed search renders labeled fields | Matches Figma | Storybook visual | |
| Search button is primary pink | #FF385C | Storybook visual | |
| Notification dot shows when hasNotifications=true | Red dot on profile | Storybook visual | |
| pnpm typecheck | No errors | CLI | |
| pnpm ai:check Navigation | Pass | CLI | |
| pnpm ai:verify Navigation | Pass | CLI | |

Required commands: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- Approved revision: pending
