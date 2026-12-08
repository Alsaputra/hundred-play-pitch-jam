import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a four-line game pitch. Name, Hook, Core loop, Why replay.
// Budget: 800 characters and 120 words, plain text, no links.
const PITCH = [
  "Name: One Step Behind",
  "Hook: You play a night guard's shadow, and the only place you are safe is inside the flashlight beam he is already pointing at you.",
  "Core loop: In the first thirty seconds you step into the beam, hold dead still while he stares, then sprint across the dark as the light sweeps away and stop the instant it swings back.",
  "Why replay: Each night redraws the floor plan and gives the guard a new tell, tired sweeps or sudden stops or humming, and from night four a second guard arrives with a shadow that slipped loose and now hunts yours.",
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
