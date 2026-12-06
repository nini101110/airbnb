import { readFileSync, writeFileSync } from "node:fs";

const reviewPath = ".ds/catalog-review.json";
const review = JSON.parse(readFileSync(reviewPath, "utf8"));

if (review.components.Navigation) {
  review.components.Navigation.behavior.cssHash = "dc82dd624bbf3f9cd6d53a8ddda461790cd3362f2b2f703fa52d914f40740955";
}

writeFileSync(reviewPath, JSON.stringify(review, null, 2) + "\n", "utf8");

const planPath = "docs/plans/pages/AirbnbClone.md";
const raw = readFileSync(planPath, "utf8");
const fi = raw.indexOf("```page-spec");
const af = raw.indexOf("\n", fi) + 1;
const fe = raw.indexOf("\n```", af);
const spec = JSON.parse(raw.slice(af, fe));

if (spec.catalog.Navigation) {
  spec.catalog.Navigation.cssHash = "dc82dd624bbf3f9cd6d53a8ddda461790cd3362f2b2f703fa52d914f40740955";
}

writeFileSync(planPath, raw.slice(0, af) + JSON.stringify(spec, null, 2) + raw.slice(fe), "utf8");
console.log("Updated Navigation cssHash.");
