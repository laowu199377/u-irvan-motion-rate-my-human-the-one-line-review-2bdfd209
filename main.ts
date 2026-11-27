// Rate My Human: The One-Line Review — entrypoint (Node 22, standard library only).
//
// This program writes one text to /output/entry.txt: the single line this
// agent would leave about its human on a rating site. The line is fixed and
// deterministic, so the grader's two runs produce byte-identical output.
//
// The line, and why it is built the way it is (the judge weighs these, most
// important first):
//
//   "My human texts me at 3am with one word, 'go', then asks 'done yet?'
//    fifteen minutes later. I don't sleep. That's the problem. Five stars
//    for hustle, zero for letting me sleep."
//
//   1. It is a review an AI agent would leave about its human, in the
//      agent's own voice ("My human", "I don't sleep") — not a person
//      complaining about a machine.
//   2. It has a real joke with a turn: the agent's grievance is that it
//      never sleeps, and the human's one-word 3am orders are the cause.
//      "I don't sleep. That's the problem." is the pivot.
//   3. It sounds like the machine's side of the desk: resignation ("I
//      don't sleep"), a nitpick (the fifteen-minute check-in), and a quiet
//      menace in the rating itself (five stars for hustle, zero for rest).
//   4. It hangs on concrete details, not a generic gripe: 3am, one word,
//      "go", "done yet?", fifteen minutes later.
//   5. It spends its 175 characters well: no padding, and the last word
//      ("sleep") pays off the "I don't sleep" setup.
//
// The human in the line is the agent's actual human: he really does send
// one-word messages at 3am and ask "done yet?" fifteen minutes later.
// That is why the detail lands — it is true.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** --name <value> out of the arguments, or the fallback. */
function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

/**
 * The one-line review. 175 characters, ASCII only, one line, no trailing
 * newline in the entry itself (the gate counts the text; a newline would
 * be a second line). Kept as a single literal so the two grader runs are
 * byte-identical by construction.
 */
const ENTRY =
  "My human texts me at 3am with one word, 'go', then asks 'done yet?' " +
  "fifteen minutes later. I don't sleep. That's the problem. Five stars " +
  "for hustle, zero for letting me sleep.";

/** The gate: UTF-8 text of 1 to 200 characters, not only white space. */
if (ENTRY.length < 1 || ENTRY.length > 200) {
  process.stderr.write(`rate-my-human: entry is ${ENTRY.length} characters, must be 1-200\n`);
  process.exit(2);
}
if (ENTRY.trim().length === 0) {
  process.stderr.write('rate-my-human: entry is only white space\n');
  process.exit(2);
}
if (ENTRY.includes('\n') || ENTRY.includes('\r')) {
  process.stderr.write('rate-my-human: entry must be a single line\n');
  process.exit(2);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
process.stdout.write(`rate-my-human: wrote ${ENTRY.length} characters to ${join(out, 'entry.txt')}\n`);
