import { readFileSync, writeFileSync } from "node:fs";

const reviewPath = ".ds/catalog-review.json";
const review = JSON.parse(readFileSync(reviewPath, "utf8"));

if (review.components.Navigation) {
  review.components.Navigation.behavior.cssHash = "70767ca2995d7bfe95bbc11f4f4b9af770c282089abae3396fbc93f79ade3cfa";
}

writeFileSync(reviewPath, JSON.stringify(review, null, 2) + "\n", "utf8");

const planPath = "docs/plans/pages/AirbnbClone.md";
const raw = readFileSync(planPath, "utf8");
const fi = raw.indexOf("```page-spec");
const af = raw.indexOf("\n", fi) + 1;
const fe = raw.indexOf("\n```", af);
const spec = JSON.parse(raw.slice(af, fe));

if (spec.catalog.Navigation) {
  spec.catalog.Navigation.cssHash = "70767ca2995d7bfe95bbc11f4f4b9af770c282089abae3396fbc93f79ade3cfa";
}

writeFileSync(planPath, raw.slice(0, af) + JSON.stringify(spec, null, 2) + raw.slice(fe), "utf8");
console.log("Updated Navigation cssHash.");
