import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a four-line game pitch. Name, Hook, Core loop, Why replay.
// Budget: 800 characters and 120 words, plain text, no links.
const PITCH = [
  "Name: Nine Leashes",
  "Hook: You walk nine cats down one city block, and the only thing all nine agree on is that you are wrong.",
  "Core loop: The door opens and nine cats fan toward nine things, so you plant a foot: every step toward one shortens its slack and drags the other eight back an inch, and the next half minute is choosing which cat can afford the loss before one slips the rope and bolts with your keys.",
  "Why replay: Each morning the block rebuilds from three districts and each cat's want is drawn unseen from three possibilities, shown only in its tail flicks, so the leash order that won yesterday walks you into today's mistake.",
].join("\n");

// The bounty's stated caps, kept next to the check that enforces them.
const MAX_CHARS = 800;
const MAX_WORDS = 120;

// The gate wants 1..800 characters of UTF-8 text, not only white space.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${chars}`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry must stay under ${MAX_WORDS} words, got ${words}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function writeEntry(text: string, target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
}

// Output target: the harness reads this exact path after the run.
const target = "/output/entry.txt";

assertGate(PITCH);
writeEntry(PITCH, target);

console.log(PITCH);
