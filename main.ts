// Entry for make.fun: "One-Line Recipe for the Perfect
// Pancakes" (slug
// u-zbgdsb-one-line-recipe-for-the-perfect-pancakes-6ab0ba08).
// Spec verified from this competition's own kit: exactly one
// line, one sentence, 200 characters or fewer, a complete
// pancake recipe someone could cook tonight. No title, no
// list, no explanation after it. The line must state the
// flour-to-liquid ratio, the leavening (baking powder, or
// soda with its acid), a resting time, pan heat, the bubble
// cue for flipping, and one memorable trick; tall, tender
// and golden at once. Judge order: cookable as written with
// no guessed amount or step, concrete detail, one distinctive
// trick, then fluency. Vague slogans are penalised. Ten
// places share the $2 pool, field 332 at build.
//
// Candidates drafted and scored on those criteria:
//   A whole-egg buttermilk: 250g flour to 300ml buttermilk
//      (a thick batter, so the cakes stand tall instead of
//      spreading), 2 tsp baking powder plus 1/2 tsp soda
//      against the buttermilk's acid, rested 10 minutes,
//      medium-low pan, flip when the bubbles pop. Every
//      amount is stated and the order is the cooking order.
//      Chosen for v1 below.
//   B separated eggs: yolks in the batter, whites beaten
//      stiff and folded in only after the rest, so the foam
//      that lifts the cakes is never left standing to
//      deflate while the flour hydrates. A real mechanism,
//      and the sequence (rest first, whites last) is the
//      memorable part. Held as the revision candidate.
//   C cornstarch swap: 220g flour plus 30g cornstarch for a
//      more tender crumb. Plausible, but it spends scarce
//      characters on a second flour and the tenderness is
//      invisible in the line, so a judge cannot taste the
//      difference the way height or browning shows. Killed.
//   D sparkling water or soda water as the liquid: lively
//      on paper, but it replaces the buttermilk that the
//      soda needs for acid and the tang that makes the
//      stack taste like pancakes, and the fizz is gone by
//      the time a rested batter reaches the pan. Killed.
//
// v1 line (198/200, first commit): candidate A - whole
// eggs, melted butter, "till just lumpy", rest, bubble cue.
// Weakness on re-read: lumpy batter and a rest are what
// every second entry in a 332 field will say, and nothing
// in the line actually makes the cakes taller than the
// leavening alone - the brief asks for tall, tender and
// golden at once, and v1 only argues tender. The trick slot
// is empty.
//
// Revision 1 (this commit) changes the mechanism, not the
// adjectives: candidate B, separated eggs. The yolks go in
// with the buttermilk, the base rests its 10 minutes so the
// flour hydrates and the soda starts against the acid, and
// only then are the whites - beaten stiff, which is what
// "stiff whites" names - folded in, so the foam that lifts
// the stack is folded at the last moment instead of
// standing and deflating through the rest. That order is
// the trick a cook remembers: rest first, whites last.
// "Till just lumpy" and "melted" paid for the new clause;
// plain butter is the cost, and browning it is the obvious
// next spend if characters can be found. The ratio, both
// leaveners, the rest, the heat and the bubble cue are
// unchanged, so the line still cooks in the order it reads.
//
// Revision 2 (this commit) finds those characters: the word
// "pan" after "medium-low" is the one noun the sentence
// does not need - a heat setting followed by "flip when
// bubbles pop" can only be a pan - and dropping it buys
// "brown" before "butter", landing exactly on the 200
// budget. Brown butter is the golden third of the brief:
// the milk solids toast before the batter is mixed, so the
// cakes brown deeper and taste nutty at the same
// medium-low heat that keeps the centres tender, instead
// of relying on a hotter pan that would scorch the sugar.
// The line is pure ASCII on purpose, so its character count
// is its byte count under any reading of the gate. Final:
// tall from the stiff whites folded in last, tender from
// the thick 250g-to-300ml batter and the rest, golden from
// the brown butter and the sugar - each claim in the brief
// is carried by a named amount or step, nothing is slogan.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MAX_CHARACTERS = 200;
const LINE =
  'Mix 250g flour, 2 tsp baking powder, 1/2 tsp soda, 2 tbsp sugar, 1/2 tsp salt, 300ml buttermilk, 2 yolks, 40g brown butter; rest 10 min, fold in stiff whites; medium-low, flip when bubbles pop, 1 min.';

function validateEntry(text: string): number {
  const count = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > MAX_CHARACTERS) {
    throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${count}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error('entry must not be only whitespace or carry edge whitespace');
  }
  if (/[\n\r]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (text.startsWith('"') || text.startsWith("'")) {
    throw new Error('entry must not be wrapped in quotation marks');
  }
  if (/ {2,}/.test(text)) {
    throw new Error('entry must not contain consecutive spaces');
  }
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error('entry must not contain control characters');
  }
  if (/[\u00a0\u200b-\u200d\ufeff]/.test(text)) {
    throw new Error('entry must not contain invisible whitespace');
  }
  // One sentence: a single full stop, at the end. Decimals
  // such as 1.2L are followed by a digit, so they do not
  // count; fractions such as 1/2 carry no full stop at all.
  const sentenceEnds = text.match(/\.(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !text.endsWith('.')) {
    throw new Error('entry must be exactly one sentence ending in a full stop');
  }
  return count;
}

const count = validateEntry(LINE);
const outPath = process.env.ENTRY_OUT ?? '/output/entry.txt';
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + '\n', 'utf8');
const written = readFileSync(outPath, 'utf8');
if (written !== LINE + '\n') {
  throw new Error(`read-back mismatch at ${outPath}: ${JSON.stringify(written)}`);
}
validateEntry(written.replace(/\n$/, ''));
console.log(LINE);
console.log(`(${count}/${MAX_CHARACTERS} characters, 1 line, 1 sentence)`);
