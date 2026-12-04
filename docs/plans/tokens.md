---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=245-3518&m=dev
palette_hash: 41140723aef72754bb5095b5e0db3b175e4865aed99a8fe8d6fe61d398a54dbe
content_hash: 0ef88fd0e20284c352f4efafaaf6f92bfb3018a3c2184351b1af11c7a1969b06
open_questions: 0
---
# Color Palette — Airbnb UI Kit

Student Figma file/node and query time:
- File: Gk7qj7N2Z6udi4cayuraA0
- Node: 245:3518 (Colors)
- Imported at: 2026-12-02

Role selection rationale: Airbnb brand palette. Primary 02 (#FF385C) is the main Rausch brand color used for CTAs. Neutrals map to background/surface/border hierarchy. Error, accent, discount, and link colors follow Figma's own descriptions.

Q: Color role mapping → A: Use these roles (chosen in chat)

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White = main page background (Shade 01) |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Lightest neutral for card/section backgrounds |
| surface-raised | neutral-02 | 245:3518 | #EBEBEB | Slightly darker for elevated elements |
| border | neutral-03 | 245:3518 | #DDDDDD | Standard divider/border color |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | More visible border for focus/emphasis |
| text | shade-02 | 245:3518 | #222222 | Dark = primary text color |
| text-secondary | neutral-07 | 245:3518 | #717171 | Mid-gray for secondary/helper text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Light gray for disabled/unavailable text |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb Rausch — main brand/action color |
| primary-hover | primary-01 | 245:3518 | #F6475F | Darker primary shade for hover state |
| primary-active | shade-02-30 | 245:3518 | #222222 | Pressed/active overlay tint (Figma variable is Shade 02 - 30%) |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary buttons |
| danger | error-02 | 245:3518 | #C13515 | Error/destructive action color |
| success | discounts | 245:3518 | #008A05 | Green = success/positive feedback |
| info | link | 245:3518 | #004CC4 | Blue from Figma Link variable — used for links and informational messages |
| accent | accent-02 | 245:3518 | #D03660 | Secondary accent for highlights |
| accent-subtle | accent-01 | 245:3518 | #F6D7DF | Light pink for subtle accent backgrounds |
| error-bg | error-01 | 245:3518 | #FEF8F6 | Error message background tint |
| warning | shade-02-5 | 245:3518 | #222222 | No dedicated warning color in Figma; Shade 02 at 5% as subtle caution tint |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 13.35:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.09:1 | warning |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.49:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 15.91:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 15.91:1 | pass |
| warning | surface | 14.85:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Color role mapping → A: Use these roles (AI proposal, chosen in chat)
- Warning uses shade-02-5 (closest available — no dedicated warning color in Figma).
- Info uses the link primitive (blue, standard for informational messages).
- `pnpm ds:apply-token-plan --prepare` fixes the contrast table and hashes.
- After approval, `status: approved` is set and `pnpm ds:apply-token-plan` runs.
