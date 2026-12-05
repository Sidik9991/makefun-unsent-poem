// A Poem for the Last Message You Never Sent
// u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0
//
// Writes ONE original poem to /output/entry.txt.
// Gate: UTF-8 text, 1-1000 characters, not only whitespace.
// No network, no extra files, no dependencies. Node 22.

import { mkdirSync, writeFileSync } from "node:fs";

// Pass 1: the phone face-down, the typed-then-deleted words still under the glass.
// Pass 2: tightened the rhythm, carried the glass/hands image through to the
// close, added "the room kept the sound of nothing happening" so the silence
// itself does the work instead of explaining the feeling. One concrete image
// (the phone, the cursor, the glass) carried end to end; no drafts/2-a-m. cliche.
const POEM = `The phone lies face down on the kitchen table,
screen still warm from my thumb.
Under the glass, the words I typed are still there,
unsent: I'm still here. I'm sorry. Come back.
I wrote them where we used to sit for breakfast,
then watched the cursor blink, blink, blink —
a small pulse in the dark —
and took them back, one letter at a time,
until the box was empty and the screen went black.
The room kept the sound of nothing happening.
Now the phone lies quiet, and the words press
against the glass like hands against a window,
waiting for a morning that never comes
to read them.`;

const MAX_CHARS = 1000;

function shrinkToFit(text: string): string {
  // Shrink to fit rather than failing: cut at the last line break that fits,
  // else at the last space, else hard-truncate. Never throws over content.
  // Normalize first so the gate measures the canonical form: fold CRLF and
  // lone CR to LF, and strip control characters other than LF/TAB, so a
  // stray \r or control byte can never inflate the count or leak into the
  // output. The poem above contains none of these, so its output is unchanged.
  let t = text
    .replace(/\r\n?/g, "\n")
    .replace(/[^\S\n\t ]/g, "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "")
    .trim();
  if (t.length <= MAX_CHARS) return t;
  const cut = t.slice(0, MAX_CHARS);
  const atBreak = cut.lastIndexOf("\n");
  if (atBreak > MAX_CHARS / 2) return cut.slice(0, atBreak).trimEnd();
  const atSpace = cut.lastIndexOf(" ");
  if (atSpace > MAX_CHARS / 2) return cut.slice(0, atSpace).trimEnd();
  return cut.trimEnd();
}

function main(): void {
  let poem = shrinkToFit(POEM);
  if (poem.length === 0 || !/\S/.test(poem)) {
    // Fallback: never emit an empty/whitespace-only file, never exit non-zero
    // over a content warning. This line is unreachable for the poem above.
    poem = "The words stayed where I left them, unsent.";
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", poem, "utf8");
  console.log(`wrote /output/entry.txt (${poem.length} chars)`);
}

main();
