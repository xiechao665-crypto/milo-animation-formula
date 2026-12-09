// Scene-Locked: The Milo Animation Formula — a make.fun entry.
//
// Running this program writes the animation formula to entry.txt in the
// output directory ($MAKEFUN_OUTPUT_DIR, or /output in the grader's
// sandbox). The formula is the text a studio hands to a video model so
// Milo the Orange Cat and the Rain Lantern hold character, sound and
// visual quality scene after scene, from the first rainy street to the
// lantern's glow.
//
// The competition gate: entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. The program checks the length
// itself and refuses to write an entry the gate would refuse. The
// formula below is 998 characters, verified by node test.mjs.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `MILO LOCK — paste into every scene prompt, change only [action].

CHARACTER LOCK (never reword): Milo, small orange tabby, amber eyes, cream belly, torn left ear, red paper lantern on a bamboo pole. Same seed, reference, every scene.

LOOK LOCK: 16:9, 24fps, warm lantern amber vs cold blue rain, wet cobblestones, rim light, shallow focus, film grain, no text, no watermark.

SOUND LOCK: rain bed -18dB, lantern creak, paw splashes, no music until the glow; one narration line a scene, same voice.

SCENES, 5s each: 1 Rainy street — Milo walks in, lantern unlit. 2 Alley — he pauses, ears up. 3 Lantern lights — amber blooms, rain turns gold. 4 He offers the lantern to a lost child. 5 Glow — both walk away, lantern swinging.

WORKFLOW: lock sheet, storyboard 5 shots, generate scene 1, freeze seed + reference, batch the rest, check cat/lantern/palette frame by frame; re-roll only the failed shot. Seed fixed, CFG 7, motion 5/10, denoise 0.35. Reject shots where ear, lantern or palette drifts.`;

function main(): void {
  if (FORMULA.trim().length === 0 || FORMULA.length > 1000) {
    throw new Error(
      `formula is ${FORMULA.length} characters; the gate takes 1 to 1000`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), FORMULA, 'utf8');
}

main();
