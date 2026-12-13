// Every algorithm shown on the site lives here, so the pages and the
// test suite (scripts/verify-algorithms.mjs) always use the exact same text.

export const ALGS = {
  /** The "sexy move": inserts a white corner when repeated 1, 3 or 5 times. */
  sexy: "R U R' U'",
  cornerInsertX3: "R U R' U' R U R' U' R U R' U'",
  /** Middle layer: edge at top-front goes to the front-right slot. */
  middleRight: "U R U' R' U' F' U F",
  /** Middle layer: edge at top-front goes to the front-left slot. */
  middleLeft: "U' L' U L U F U' F'",
  /** Yellow cross: dot → L → line → cross. */
  yellowCross: "F R U R' U' F'",
  /** Sune: orients the yellow corners. */
  sune: "R U R' U R U2 R'",
  /** A-perm: cycles three top corners, "headlights" at the back. */
  aPerm: "R' F R' B2 R F' R' B2 R2",
  /** U-perm (a): solved side at back, front edge goes to the right. */
  uPermA: "R U' R U R U R U' R' U' R2",
  /** U-perm (b): solved side at back, front edge goes to the left. */
  uPermB: "R2 U R U R' U' R' U' R' U R'",
  /** 4×4: pair an edge (pieces at front-right top and front-left bottom). */
  pairEdge: "Dw R U R' Dw'",
  /** 4×4: the last two unpaired edges at front-left and front-right. */
  lastTwoEdges: "Dw R F' U R' F Dw'",
  /** 4×4 OLL parity: flips the front edge pair. */
  ollParity: "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'",
  /** 4×4 PLL parity: swaps the front and back edge pairs. */
  pllParity: "2R2 U2 2R2 Uw2 2R2 Uw2",
} as const;
