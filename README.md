# Twist & Solve 🧩

A playful, interactive guide to solving the Rubik's Cube — 2×2, 3×3, 4×4 and bigger — built with Next.js and plain CSS.

- **Notation** page with a cube you can turn by pressing move buttons
- **2×2** (3 steps), **3×3** (7-step layer-by-layer method) and **4×4+** (reduction + parity) guides
- Every algorithm has an animated player: play, pause, step and jump to any move

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Algorithms are machine-checked

All algorithms live in [`src/lib/algorithms.ts`](src/lib/algorithms.ts), and the pages read them from there. A cube simulator ([`src/lib/cube.ts`](src/lib/cube.ts)) checks them:

```bash
npm run verify
```

The test suite checks the move directions, that each algorithm only moves the pieces it should, and that following the guide's written instructions solves thousands of random last layers on the 2×2, 3×3 and 4×4 (parity included).
