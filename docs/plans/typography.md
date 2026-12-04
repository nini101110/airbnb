---
kind: typography
revision: 1
status: review-required
source_url: https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=245-3517&m=dev
typography_hash: pending
base_hash: pending
content_hash: pending
open_questions: 0
font_check: confirmed
---
# Typography — Airbnb UI Kit

Figma file/node and query time:
- File: Gk7qj7N2Z6udi4cayuraA0
- Node: 245:3517 (Typography)
- Imported at: 2026-12-02

Student chosen font/roles and rationale:
- Font: SF Pro (system-ui fallback until font file added to my-assets/typo/)
- 10 semantic text tokens mapped from 16 Figma text styles
- Line heights: 100 in Figma = 1.0 (unitless ratio), 24px at 18pt = 1.33 ratio

Q: Typography role mapping → A: Use these roles (chosen in chat)

<!-- typography-mappings:start -->
| 기존 CSS 토큰 | Figma 스타일 이름 | 필드 | 원본 값 | 단위/참조 확인 | 근거 |
|---|---|---|---|---|---|
| --text-body-2 | Body Copy/14pt Regular | size | 14 | - | Secondary body text |
| --text-body-2 | Body Copy/14pt Regular | fontWeight | 400 | - | Regular weight from Figma |
| --text-body-1 | Body Copy/16pt Regular | size | 16 | - | Default body text |
| --text-body-1 | Body Copy/16pt Regular | fontWeight | 400 | - | Regular weight from Figma |
| --text-title | Header/22pt Semibold | size | 22 | - | Card and section titles |
| --text-title | Header/22pt Semibold | fontWeight | 590 | - | Semibold weight from Figma |
<!-- typography-mappings:end -->

| 질문 | 선택지·영향 | 학생 답 | 상태 |
|---|---|---|---|
| 대표 글꼴·역할·줄높이 단위 | A: SF Pro with system fallback, 10 semantic tokens / B: Change some | A: Use these roles | resolved |
