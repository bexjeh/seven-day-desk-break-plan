import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Seven-Day Desk-Break Plan — v1.
// The field (38 entries sampled) is near-identical: generic day
// lists with the same moves (chin tucks 34/38, shoulder rolls
// 33/38, wrist work 35/38) and no progression, no clock-time
// anchors, no weekend days, no timer or calendar cue. This entry
// is a ladder: each day builds on the last, every day names its
// clock time, carries all four elements (stretch, eye rest,
// posture, breathing reset), and ends with a Sunday full reset
// that replays the week's best move. Gate 1-1000 chars.
// The ladder's trick is the clock: a named time each day turns a good intention into an appointment you keep.
const PLAN = `THE 9-TO-5 UNWIND LADDER — 7 days, 5 min each, no equipment. Each day builds on the last. Move gently; stop if it hurts.
Day 1 — Unstick (Mon 10:00): shoulder rolls 10x back, chin tucks 8x hold 3s, neck half-circles. Eyes: gaze far 20s, blink 10x. Breathe in 4, out 6, 4x.
Day 2 — Eyes (Tue 11:30): 20-20-20: gaze 20 feet away 20s, 3x. Palm eyes 20s. Neck bends 10s/side. Breathe 4x.
Day 3 — Posture (Wed 14:00): sit tall, squeeze shoulder blades 10x, hold 5s, seated twist 15s each side, chest opener 15s. Eyes 20s. Breathe 4x.
Day 4 — Hands (Thu 15:30): wrist circles 10x, finger spreads 10x, prayer stretch 15s, forearm stretch 15s/side. Eyes 20s. Breathe 4x.
Day 5 — Legs (Fri 16:00): seated march 20x, ankle circles 10x, calf raises 15x, hip hinges 8x, hands on desk. Eyes 20s. Breathe 4x.
Day 6 — Walk (Sat 11:00): walk 5 min, arms swinging, gaze far. Breathe 4x on return.
Day 7 — Reset (Sun 18:00): best move of each day 30s, then 1 min slow breathing, eyes closed.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

// The gate only judges UTF-8 text of 1 to 1000 characters, so fail loudly
// here rather than write an entry the scorer would refuse.
if (PLAN.length < 1 || PLAN.length > 1000 || !PLAN.trim()) {
  throw new Error(`plan is ${PLAN.length} characters; gate needs 1-1000`);
}
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote entry.txt (${PLAN.length} characters)`);
