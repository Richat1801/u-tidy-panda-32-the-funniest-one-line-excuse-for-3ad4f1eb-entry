// One-line excuse: cat sat on shoes. Gate: 1-159 chars in /output/entry.txt.
// Candidates scored /5 each on the judge brief, in order of importance:
// funny, specifically cat-hostage, concrete detail, natural excuse.
// Length alone does not count, so ties go to the shorter line.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  line: string;
  funny: number;
  hostage: number;
  detail: number;
  natural: number;
};

const candidates: Candidate[] = [
  { line: "Sorry I'm late — my cat is asleep on both shoes, and moving her now would make me the villain in a story she'll tell the other cats.", funny: 4, hostage: 4, detail: 3, natural: 4 },
  { line: "Running late: my cat claimed my warm shoes as a heated bed, gave me one slow blink, and legally I now work from the hallway.", funny: 4, hostage: 5, detail: 5, natural: 4 },
  { line: "Sorry, I'm in a hostage negotiation: my cat is sitting on my shoes demanding a second breakfast, and she knows I have a 9 a.m.", funny: 5, hostage: 5, detail: 4, natural: 5 },
  { line: "Late because my cat sat on my shoes, stared through my soul, and I chose peace over the 8:40 train.", funny: 4, hostage: 4, detail: 4, natural: 4 },
  { line: "I tried to leave, but my cat turned my shoes into a throne, and apparently I'm just the staff who pays rent here.", funny: 4, hostage: 3, detail: 2, natural: 4 },
  { line: "Sorry I'm late — I promised I'd be early, then my cat sat on my shoes and my entire morning became a negotiation I lost.", funny: 3, hostage: 4, detail: 4, natural: 5 },
  { line: "My cat is asleep on my shoes with one paw over the laces like a bouncer, so I'll be late and emotionally supervised.", funny: 5, hostage: 5, detail: 5, natural: 4 },
  { line: "Can't leave yet: my cat's warming both shoes, I'm dressed, keys in hand, and she's pretending this is a compliment.", funny: 4, hostage: 5, detail: 4, natural: 5 },
  { line: "Sorry, my cat sat on my shoes and refused to move, so I'm currently being held hostage by 4kg of confidence.", funny: 4, hostage: 4, detail: 3, natural: 5 },
  { line: "Running 10 late — my cat fell asleep on my shoes, and waking her would cost more than this meeting.", funny: 4, hostage: 3, detail: 4, natural: 5 },
  // Revision 1: merge the two leaders — bouncer paw (best image) with the
  // second-breakfast demand (best hostage beat), plus warm shoes from the
  // brief. "Ransom" lands the hostage joke as the final word-group instead
  // of trailing off on a meeting time.
  // Revision 2: cut the double apology ("Sorry, running late") and swap
  // "claimed" for "asleep on", so she plainly will not move; shorter and
  // reads like a real text to a boss. 128 -> 124 chars, same three beats.
  { line: "Running late: my cat's asleep on my warm shoes, one paw over the laces like a bouncer, and the ransom is a second breakfast.", funny: 5, hostage: 5, detail: 5, natural: 5 },
];

function score(c: Candidate): number {
  // Weight the brief's order: funny first, then hostage specificity.
  return c.funny * 4 + c.hostage * 3 + c.detail * 2 + c.natural;
}

function pick(pool: Candidate[]): Candidate {
  const valid = pool.filter((c) => {
    const n = [...c.line].length;
    return n >= 1 && n <= 159 && c.line.trim().length > 0;
  });
  if (valid.length === 0) throw new Error("no candidate inside the 1-159 gate");
  return [...valid].sort(
    (a, b) => score(b) - score(a) || [...a.line].length - [...b.line].length,
  )[0];
}

const winner = pick(candidates);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
console.log(`${[...winner.line].length} chars: ${winner.line}`);
