import * as fs from "node:fs";

// Entry word: "Nova" — a short, name-like word for the first day of the
// working week. Brisk, easy to say, and it slides into ordinary sentences
// wherever "Monday" would go: "See you on Nova", "Nova morning".

const WORD = "Nova";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", WORD, "utf8");
