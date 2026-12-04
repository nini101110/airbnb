/* @ds-generated — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Cards (232:1780) — Airbnb UI Kit
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(Card, "https://www.figma.com/design/Gk7qj7N2Z6udi4cayuraA0/Hassan-Yin-Mei_Assignent2_Airbnb-UI-Kit?node-id=232-1780", {
  props: {
    variant: figma.enum("Variant", {
      "Default": "default",
      "Horizontal": "horizontal",
      "Booking": "booking",
    }),
    imageSrc: figma.string("Image"),
    badge: figma.enum("Badge", {
      "Superhost": "superhost",
      "Close": "close",
    }),
    favorite: figma.boolean("Favorite"),
    heading: figma.string("Heading"),
    subtitle: figma.string("Subtitle"),
  },
  example: ({ variant, imageSrc, badge, favorite, heading, subtitle }) => (
    <Card variant={variant} imageSrc={imageSrc} badge={badge} favorite={favorite} heading={heading} subtitle={subtitle} />
  ),
});
