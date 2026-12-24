// The text that stayed in drafts: one sentence, no explanation, the
// kind of message you type at a red light and delete at the next one.
// Gate: entry.txt holds 1..240 characters of UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 240;

// The hoodie is the concrete thing; the car outside the house is the
// moment. It reads like a real unsent text because it confesses the
// small cowardice instead of making a grand speech about feelings.
// "Last Sunday" pins it to a day anyone can picture, and twenty
// minutes is long enough to be honest, short enough to be believed.
const SENTENCE =
  "I still have your grey hoodie and I was going to bring it back " +
  "last Sunday, but I sat in the car outside your house for twenty " +
  "minutes and drove home instead.";

function checkSentence(text: string): string {
  if (text.trim() !== text) throw new Error("no padding around a confession");
  if (/[\r\n]/.test(text)) throw new Error("one sentence, one line");
  const endings = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (endings.length !== 1) {
    throw new Error(`expected exactly one sentence, found ${endings.length} endings`);
  }
  if (/https?:|@\w/.test(text)) throw new Error("no links or handles in a text");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`sentence is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const sentence = checkSentence(SENTENCE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${sentence}\n`, { encoding: "utf8" });
  console.log(`unsent text written (${Array.from(sentence).length} chars)`);
}

main();
