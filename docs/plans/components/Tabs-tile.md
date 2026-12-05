---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=1397-2818
facts_complete: true
open_questions: 0
---

# Tabs — tile variant (Service tab)

## 1. Request

- Add `"tile"` variant to existing Tabs component for the Figma "Service tab" (1397:2818)
- Each tab renders as a tile: 62×62 icon area (12px radius, 6px padding) with 48×48 icon inside, label below
- 3 states: Default (white bg), Hover (pink fill), Selected (red border + pink tint)
- Text/icon color is white across all states (renders over hero banner)

## 2. Figma facts (from facts file)

| Property | Value |
|---|---|
| Base size | 60×93 (60 wide, 62 icon + 12 gap + ~19 label) |
| Icon item | 62×62, border-radius 12px, padding 6px, bg white |
| Service icon area | 48×48 |
| Label | 16px SF Pro Regular, white, centered |
| Gap icon→label | 12px |
| Default | Icon item bg: #FFFFFF, text: #FFFFFF |
| Hover | Icon item bg: #FCEDED |
| Selected | Icon item border: #C72D65, inner bg: rgba(241,164,164,0.2) |

## 3. Color mapping

| Figma state | Figma value | Token / decision |
|---|---|---|
| Default bg | #FFFFFF | `var(--color-bg)` = #FFFFFF ✓ |
| Text/icon | #FFFFFF | `var(--color-on-primary)` = #FFFFFF ✓ |
| Hover bg | #FCEDED | No exact token — use raw `#FCEDED` |
| Selected border | #C72D65 | No exact token — closest is `--color-primary` (#FF385C). Use raw `#C72D65` for Figma accuracy |
| Selected inner bg | rgba(241,164,164,0.2) | No exact token — use raw value |

## 4. Changes

| File | Change |
|---|---|
| `Tabs.tsx` | Add `"tile"` to `TabsVariant`; add `iconSrc?: string` and `iconAlt?: string` to `TabItem`; render `<img>` above label in tile variant |
| `Tabs.css` | Add `.ds-tabs--tile` rules: no list border, tile frame (62×62, 12px radius), white bg, hover #FCEDED, selected border #C72D65 + inner bg rgba(241,164,164,0.2), white text |

## 5. Tile rendering (tile variant only)

```
<button class="ds-tabs__tab">
  <span class="ds-tabs__tile-icon">       ← 62×62, border-radius 12px, padding 6px
    <img src={iconSrc} alt={iconAlt} />   ← 48×48
  </span>
  <span class="ds-tabs__tile-label">      ← 16px, white
    {label}
  </span>
</button>
```

## 6. Impact on existing usage

- Inspiration tabs (Home, ListingDetail) use default `variant="line"` — unchanged
- Only hero service-tabs will use `variant="tile"` with icons
- ARIA/keyboard logic unchanged

## 7. Plan usage

```json
{
  "id": "service-tabs",
  "component": "Tabs",
  "props": {
    "variant": "tile",
    "items": [
      { "id": "all", "label": "All", "iconSrc": "typeall", "iconAlt": "All", "content": null },
      ...
    ]
  }
}
```

## 8. Verification

| Check | Expected |
|---|---|
| `pnpm typecheck` | Pass |
| `pnpm web:build` | Pass |
| `pnpm ai:check-page Home` | Pass |
| `pnpm ai:check-page ListingDetail` | Pass |
| Tile visual | 62×62 white tiles, 12px radius, icons centered, labels below |
| Hover state | Light pink fill (#FCEDED) on hover |
| Selected state | Red border (#C72D65) + pink tint bg on selected |
