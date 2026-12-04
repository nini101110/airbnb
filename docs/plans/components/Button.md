---
kind: component
components: [Button, Link]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Button & Link — Airbnb UI Kit

## 1. Request and applied rules

- Requested work: Update Button and Link components to match Airbnb Figma design (node 232:1522)
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01–R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node: Gk7qj7N2Z6udi4cayuraA0 / 232:1522 (Buttons section)
- Target code: `src/components/Button/` and `src/components/Link/`

## 2. Component role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Button role | Figma: "A button is a UI element that allows the user to initiate an action or command when clicked." | Standard action button with click callback | Confirmed |
| Link role | Figma: blue text links, some with chevron icon | Navigation link (<a> tag), separate from Button | Confirmed — separate component |
| Clickable area | Full button rectangle including padding | Entire button is clickable | Confirmed |
| Keyboard/focus | Focus state shown in Figma with ring | :focus-visible ring, Tab-navigable | Confirmed |
| Disabled | Disabled state shown (gray) | disabled attribute, no click, cursor not-allowed | Confirmed |

## 3. Existing components and change scope

- **Button** (`src/components/Button/`): Existing starter with primary/secondary/outline/tertiary variants. Remove `outline`, update colors/sizes, add `loading` prop.
- **Link** (`src/components/Link/`): Existing starter with default/inline variants. Update color to Airbnb blue (#004CC4), add optional chevron icon for navigation links.
- **Files to change:**
  - `src/components/Button/Button.tsx` — update variants, add loading
  - `src/components/Button/Button.css` — update colors, sizes, loading animation
  - `src/components/Button/Button.stories.tsx` — update stories for Airbnb variants
  - `src/components/Link/Link.tsx` — add chevron icon prop, update color
  - `src/components/Link/Link.css` — update to Airbnb link style
  - `src/components/Link/Link.stories.tsx` — update stories

## 4. Nested parts

No nested Figma instances. The button instances in Figma are all the same component at different states/sizes.

| Figma instance | Original component/set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — | — | — | — | none — single button component with variants | confirmed |

## 5. Figma states and sizes

### Sizes

| Size | Width | Height | Notes |
|---|---|---|---|
| l (full-width) | 520px (full-width) | 47px | Spans container |
| m (default) | auto (content) | 47px | Width fits text |
| s (small) | auto (min 91px) | 48px | Compact |

### States per variant

| Variant | State | Background | Text | Border | Notes |
|---|---|---|---|---|---|
| Primary | Default | #FF385C (primary) | #FFFFFF | none | Rounded |
| Primary | Hover | #F6475F (primary-hover) | #FFFFFF | none | |
| Primary | Pressed | #FF385C (primary) | #FFFFFF | none | |
| Primary | Focus | #FF385C (primary) | #FFFFFF | 2px #222222 ring | +8px outer |
| Primary | Loading | #EBEBEB | — (3 dots) | none | Animated dots |
| Primary | Disabled | #EBEBEB | #FFFFFF (faded) | none | cursor not-allowed |
| Secondary | Default | #222222 (text) | #FFFFFF | none | Rounded |
| Secondary | Hover | #222222 (slightly lighter) | #FFFFFF | none | |
| Secondary | Focus | #222222 | #FFFFFF | 2px #222222 ring | +8px outer |
| Secondary | Disabled | #EBEBEB | #FFFFFF (faded) | none | |
| Tertiary | Default | transparent | #222222 (text) | 1px #DDDDDD (border) | Rounded |
| Tertiary | Hover | #F7F7F7 (surface) | #222222 | 1px #DDDDDD | |
| Tertiary | Focus | transparent | #222222 | 2px #222222 ring | +8px outer |
| Tertiary | Disabled | transparent | #C2C2C2 (text-disabled) | 1px #DDDDDD | |
| Link | Default | transparent | #004CC4 (info) | none | No underline |
| Link | Hover | transparent | #004CC4 | none | Underline appears |

### Focus ring
- 2px solid #222222, offset 2px outside the button
- Only visible on keyboard focus (:focus-visible)

## 6. Color and token mapping

| Element / State | Figma value | Primitive | Semantic role | CSS value | Match |
|---|---|---|---|---|---|
| Primary bg | #FF385C | primary-02 | --color-primary | var(--color-primary) | Yes |
| Primary hover bg | #F6475F | primary-01 | --color-primary-hover | var(--color-primary-hover) | Yes |
| Primary text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | Yes |
| Secondary bg | #222222 | shade-02 | --color-text | var(--color-text) | Yes — reused for bg |
| Secondary text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | Yes |
| Tertiary border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | Yes |
| Tertiary hover bg | #F7F7F7 | neutral-01 | --color-surface | var(--color-surface) | Yes |
| Tertiary text | #222222 | shade-02 | --color-text | var(--color-text) | Yes |
| Disabled bg | #EBEBEB | neutral-02 | --color-surface-raised | var(--color-surface-raised) | Yes |
| Disabled text | faded white/gray | — | --color-text-disabled | var(--color-text-disabled) | Yes |
| Link text | #004CC4 | link | --color-info | var(--color-info) | Yes |
| Focus ring | #222222 | shade-02 | --color-text | var(--color-text) | Yes |

## 7. Icons and assets

| Asset | Source | Size/color/stroke | Shown in states | Not shown | Confirmed |
|---|---|---|---|---|---|
| Loading dots (3) | Drawn in CSS | 3 white circles, animated | Primary loading | All others | Yes — CSS animation |
| Chevron right (Link) | SVG inline | 16×16, currentColor | Link with icon | Link without icon | Yes — inline SVG |

## 8. Public API

### Button

| Prop | Basis | Default | Values | Notes |
|---|---|---|---|---|
| variant | Figma type | "primary" | "primary" \| "secondary" \| "tertiary" | Removed "outline" |
| size | Figma size | "m" | "l" \| "m" \| "s" | l=full-width, m=auto, s=compact |
| loading | Figma loading state | false | boolean | Shows 3-dot animation, disables click |
| fullWidth | Figma full-width row | false | boolean | Alternative to size="l" |
| disabled | Figma disabled state | false | boolean | From ButtonHTMLAttributes |
| children | Button label | — | ReactNode | Text content |
| onClick | Standard | — | () => void | From ButtonHTMLAttributes |
| type | Standard | "button" | "button" \| "submit" \| "reset" | From ButtonHTMLAttributes |

### Link

| Prop | Basis | Default | Values | Notes |
|---|---|---|---|---|
| variant | Figma style | "default" | "default" \| "inline" | inline = always underlined (in-sentence) |
| size | Figma size | "md" | "sm" \| "md" | |
| hasIcon | Figma chevron | false | boolean | Shows right chevron |
| disabled | Figma disabled | false | boolean | Removes href |
| external | Standard | false | boolean | Opens in new tab |
| children | Link text | — | ReactNode | |
| href | Standard | — | string | From AnchorHTMLAttributes |

## 9. Q&A and user decisions

| Question ID | Item | Choices | User answer | Status |
|---|---|---|---|---|
| Q-01 | Link as separate component or Button variant? | A: Separate Link component / B: Button variant | A: Separate (Recommended) | resolved |
| Q-02 | Remove outline variant? | A: Replace with link / B: Keep outline | A: Replace (Recommended) | resolved |
| Q-03 | Default button width? | A: Auto (content) / B: Fixed ~160px | A: Auto (Recommended) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Primary default renders #FF385C bg, white text | Matches Figma screenshot | Storybook visual + computed style | |
| Primary hover shows #F6475F | Matches Figma | Storybook :hover state | |
| Secondary default shows #222222 bg, white text | Matches Figma | Storybook visual | |
| Tertiary default shows transparent bg, border, dark text | Matches Figma | Storybook visual | |
| Link shows blue text, optional chevron | Matches Figma | Storybook visual | |
| Loading shows 3 animated dots | Matches Figma loading screenshot | Storybook visual + animation | |
| Disabled state grayed out, no click | Matches Figma | Storybook + click test | |
| Focus ring visible on Tab | 2px dark ring | Storybook keyboard test | |
| All sizes render correctly | l=full, m=auto, s=compact | Storybook Matrix | |
| pnpm typecheck | No errors | CLI | |
| pnpm ai:check Button | Pass | CLI | |
| pnpm ai:verify Button | Pass | CLI | |

Required commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User chose all recommended options: separate Link, replace outline with link, auto width
- Approved revision: pending
