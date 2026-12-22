import { mkdirSync, writeFileSync } from "node:fs";

// One smart addition only: a spoonful of chili crisp does the frying,
// the seasoning, and the sauce in a single pan.
const entry =
  "Fry one egg in a spoonful of sizzling chili crisp until its edges turn lacy and crunchy, keep the yolk molten, then spoon the garlicky heat over every bite.";

if (entry.length >= 180 || entry.includes("#") || entry.includes("http")) {
  throw new Error("entry must be one plain-text line under 180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
