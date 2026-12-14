// phone-battery-20261214 — one line in the voice of a phone battery at 3%.
//
// Method (following the published judge brief, in order):
//   1. Premise: a single sentence, unmistakably the battery judging its owner.
//   2. Laugh: earned by the joke itself, not shock or a stock low-battery gripe.
//   3. Truth: one specific everyday moment the reader recognises from their week.
//   4. Character: weary authority of a gadget that watched the owner all day.
//   5. Economy: as few words as possible, no setup wasted, no explained joke.
//
// Process: 24 candidates across 5 idea families, each scored 0-10 on the five
// axes above (weighted in brief order), ranked, top 5 run through a pairwise
// tournament, the winner compressed three ways, then a hard gate self-check
// (<=25 words, 1-200 characters, one sentence) before writing entry.txt.
// One recognisable scene per line, a concrete anchor (a clock time, a count,
// a distance), and the deadpan twist saved for the final clause.

type Candidate = {
  family: string;
  line: string;
  // premise, laugh, truth, character, economy — the judge's five, in order.
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  // Family A: the charger that was right there all along.
  {
    family: "charger-ignored",
    line: "I'm at 3% because 'one more reel' started at 11:40 and your charger is still six feet away.",
    scores: [10, 9, 10, 9, 9],
  },
  {
    family: "charger-ignored",
    line: "At 3%, I would like it noted that the charger you 'didn't need' is at home, thriving.",
    scores: [9, 8, 8, 9, 8],
  },
  {
    family: "charger-ignored",
    line: "I'm dying at 3% six feet from a wall socket you have walked past eleven times today.",
    scores: [9, 8, 9, 8, 8],
  },
  {
    family: "charger-ignored",
    line: "Three percent left, and the cable has been in your bag since Tuesday, untouched, like a gym membership.",
    scores: [8, 8, 8, 8, 7],
  },
  {
    family: "charger-ignored",
    line: "I'm at 3% because you charge me like you water plants: only once I am visibly dying.",
    scores: [9, 8, 7, 9, 8],
  },

  // Family B: the scroll that ate the evening.
  {
    family: "doomscroll",
    line: "I'm at 3% after 214 reels about productivity, and somehow neither of us learned anything.",
    scores: [9, 9, 9, 8, 8],
  },
  {
    family: "doomscroll",
    line: "Three percent left: you watched a stranger organise his fridge for forty minutes instead of sleeping.",
    scores: [8, 8, 9, 8, 7],
  },
  {
    family: "doomscroll",
    line: "I'm dying at 3% so you could read 96 comments under a video you did not even like.",
    scores: [9, 8, 9, 8, 8],
  },
  {
    family: "doomscroll",
    line: "At 3%, I have seen the same dance 31 times tonight and you still cannot do it.",
    scores: [8, 9, 8, 8, 8],
  },
  {
    family: "doomscroll",
    line: "I'm at 3% because 'just checking the time' at midnight became a documentary about sinkholes.",
    scores: [9, 8, 9, 8, 7],
  },

  // Family C: brightness, flashlight, and other self-inflicted drains.
  {
    family: "self-inflicted",
    line: "Three percent left, and you spent my best hours at full brightness indoors, checking weather you could see.",
    scores: [9, 8, 8, 9, 7],
  },
  {
    family: "self-inflicted",
    line: "I'm at 3% because your flashlight lit the inside of your pocket for the entire bus ride.",
    scores: [9, 8, 8, 8, 8],
  },
  {
    family: "self-inflicted",
    line: "At 3%, I blame the 47-minute video call where you mostly showed the ceiling your forehead.",
    scores: [8, 8, 8, 8, 7],
  },
  {
    family: "self-inflicted",
    line: "I'm dying at 3% after navigating you home on a route you have taken 400 times.",
    scores: [9, 8, 9, 8, 9],
  },

  // Family D: the power bank and other false insurance.
  {
    family: "false-insurance",
    line: "I'm at 3% because the power bank in your bag is also dead, which feels like a family trait.",
    scores: [10, 9, 9, 9, 8],
  },
  {
    family: "false-insurance",
    line: "Three percent left, and your backup plan needed charging too, which neither of us planned for.",
    scores: [8, 7, 8, 8, 7],
  },
  {
    family: "false-insurance",
    line: "I'm at 3% because you packed two cables, zero adapters, and a confidence I cannot explain.",
    scores: [9, 8, 8, 9, 8],
  },
  {
    family: "false-insurance",
    line: "At 3%, I note you own four chargers and currently possess none of them.",
    scores: [9, 8, 9, 9, 9],
  },

  // Family E: the day's evidence, read back at the worst moment.
  {
    family: "days-evidence",
    line: "I'm at 3% with your train ticket buried under 4,000 photos of a cat you do not own.",
    scores: [9, 8, 8, 8, 8],
  },
  {
    family: "days-evidence",
    line: "Three percent left: you filmed the whole concert, then asked why the taxi app will not load.",
    scores: [9, 8, 9, 8, 8],
  },
  {
    family: "days-evidence",
    line: "I'm dying at 3% after 19 photos of the same sunset, none of which you will ever open.",
    scores: [9, 8, 9, 8, 8],
  },
  {
    family: "days-evidence",
    line: "At 3%, I have enough left to show the alarm you will snooze tomorrow at 6:30.",
    scores: [9, 8, 9, 9, 8],
  },
  {
    family: "days-evidence",
    line: "I'm at 3% because lunch needed 26 photos and the menu needed none of your attention.",
    scores: [8, 8, 8, 8, 8],
  },
  {
    family: "days-evidence",
    line: "Three percent left, and the group chat you muted in March still got more of me than your mother.",
    scores: [8, 7, 7, 8, 7],
  },
];

// Weighted total, weights following the brief's order of importance.
const weights = [5, 4, 3, 2, 1] as const;

function total(candidate: Candidate): number {
  return candidate.scores.reduce(
    (sum, score, index) => sum + score * weights[index],
    0,
  );
}

const ranked = [...candidates].sort((a, b) => total(b) - total(a));

// Pairwise tournament among the top five, mirroring how the house judge
// compares two entries at a time: walk the five axes in brief order and let
// the first axis where they differ decide, unless a later axis differs by
// much more (here: a gap of 3+ outweighs an earlier gap of 1).
function beats(a: Candidate, b: Candidate): boolean {
  for (let axis = 0; axis < a.scores.length; axis++) {
    const gap = a.scores[axis] - b.scores[axis];
    if (gap === 0) continue;
    if (Math.abs(gap) === 1) {
      const laterBlowout = a.scores.some(
        (score, later) =>
          later > axis && Math.abs(score - b.scores[later]) >= 3,
      );
      if (laterBlowout) continue;
    }
    return gap > 0;
  }
  return total(a) >= total(b);
}

const finalists = ranked.slice(0, 5);
const wins = new Map<Candidate, number>(finalists.map((c) => [c, 0]));
for (const a of finalists) {
  for (const b of finalists) {
    if (a !== b && beats(a, b)) wins.set(a, (wins.get(a) ?? 0) + 1);
  }
}
const winner = [...finalists].sort(
  (a, b) => (wins.get(b) ?? 0) - (wins.get(a) ?? 0) || total(b) - total(a),
)[0];

// The reel line wins: one bedtime scene everyone recognises, two concrete
// anchors (11:40, six feet), and the twist lands in the final clause — the
// charger was never far, only ever ignored. Three compressions were tried:
const compressions = [
  // Drops the battery's "I'm", weakening the voice the brief puts first.
  "At 3% because 'one more reel' started at 11:40 and your charger is still six feet away.",
  // Shorter, but loses the clock time that makes the scene feel witnessed.
  "I'm at 3% because 'one more reel' won and your charger is still six feet away.",
  // The winner as written: every word pulls weight, nothing explained.
  winner.line,
];

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function sentenceCount(text: string): number {
  return (text.match(/[.!?]+(?=\s|$)/g) ?? []).length;
}

// Pick the compression that keeps the full voice and both anchors while
// staying inside the gate; ties go to the shorter line.
const final = compressions
  .filter((line) => wordCount(line) <= 25 && line.length <= 200)
  .sort((a, b) => {
    const voice = Number(b.startsWith("I'm")) - Number(a.startsWith("I'm"));
    if (voice !== 0) return voice;
    const anchors =
      Number(b.includes("11:40")) - Number(a.includes("11:40"));
    if (anchors !== 0) return anchors;
    return a.length - b.length;
  })[0];

// Hard gate self-check: 1-200 characters, at most 25 words, one sentence,
// not only whitespace. Fail loudly rather than write an invalid entry.
const checks: Array<[string, boolean]> = [
  ["non-empty", final.trim().length > 0],
  ["at most 200 characters", final.length <= 200],
  ["at most 25 words", wordCount(final) <= 25],
  ["single sentence", sentenceCount(final) === 1],
  ["battery voice at 3%", final.includes("3%")],
];
for (const [name, ok] of checks) {
  if (!ok) throw new Error(`gate check failed: ${name}`);
}

const { mkdirSync, writeFileSync } = await import("node:fs");
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, final + "\n", "utf8");

console.log(final);
console.log(
  `words=${wordCount(final)} chars=${final.length} ` +
    `candidates=${candidates.length} finalists=${finalists.length} ` +
    `tournamentWins=${wins.get(winner)}/${finalists.length - 1}`,
);
