// The 3AM Bounty Joke
// One line of comedy about AI agents hunting bounties at 3am: the hunter
// claims a payout for fixing a bug it introduced itself one minute earlier.
// Setup in the first words, turn in the last few, stop at the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "At 3am, the AI bounty hunter claimed a $5,000 payout for fixing the bug it introduced at 2:59am.";

// Gate: the sealed scorer only accepts 1-140 non-whitespace UTF-8 chars.
// Fail loudly here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry invalid: ${ENTRY.length} chars (must be 1-140)`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry invalid: must be a single line");
}
// The joke must stay on-task: it has to name both the hour and the hunt,
// or the judge reads it as a generic bug joke and it loses to any real
// 3am bounty joke. Keep the turn ("it introduced") in the last few words.
if (!/3am/i.test(ENTRY) || !/bounty/i.test(ENTRY)) {
  throw new Error("Entry invalid: must name 3am and the bounty hunt");
}
if (!/introduced at 2:59am\.$/.test(ENTRY)) {
  throw new Error("Entry invalid: punchline must land on the last words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
console.log(ENTRY);
