// Sorry, I Heard That Wrong — entry program.
// Writes the apology a smart speaker gives after mishearing its owner
// (1-140 chars) to /output/entry.txt.
// The joke: the speaker misheard "water the plants" as an instruction for
// the plants, and now reports back that the plants refused the job.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LIMIT = 140;

class MisheardApology {
  private readonly setup = "Sorry — you said 'water the plants'.";
  private readonly twist = "I told the plants to water you instead.";
  private readonly punch = "They declined.";

  message(): string {
    return `${this.setup} ${this.twist} ${this.punch}`;
  }

  assertValid(text: string): void {
    const n = [...text].length;
    if (n < 1 || n > LIMIT) {
      throw new Error(`apology fails the 1-${LIMIT} character gate (${n})`);
    }
    if (text.includes("\n")) {
      throw new Error("apology must be a single line");
    }
    // It must be the device apologising for a mishearing, not a generic sorry.
    if (!/^Sorry/.test(text) || !/you said/.test(text)) {
      throw new Error("apology must open as the device owning its mishearing");
    }
    // The punch lands on the plants refusing: the last word must be the refusal.
    if (!/They declined\.$/.test(text)) {
      throw new Error("apology must end on the plants declining");
    }
    // Three beats: the mishearing, the reversed instruction, the refusal.
    const beats = text.split(/(?<=\.)\s+/);
    if (beats.length !== 3) {
      throw new Error(`apology must be three beats, got ${beats.length}`);
    }
  }
}

const apology = new MisheardApology();
const line = apology.message();
apology.assertValid(line);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(dir, { recursive: true });
await writeFile(join(dir, "entry.txt"), new TextEncoder().encode(line));
console.log(`wrote ${[...line].length} chars to ${join(dir, "entry.txt")}`);
