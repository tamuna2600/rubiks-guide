// Verifies every algorithm and every "how to hold the cube" rule in the guide.
// Run with:  npm run verify
import { solved, applyAlg, invert, faceGrid, isSolved, WHITE_TOP, YELLOW_TOP } from "../src/lib/cube.ts";
import { ALGS } from "../src/lib/algorithms.ts";

let failures = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failures++;
  console.log(`${ok ? "  PASS" : "✗ FAIL"}  ${name}${!ok && detail ? `  (${detail})` : ""}`);
};
const section = (t) => console.log(`\n${t}`);

// ---------- helpers ----------
const key = (v) => v.join(",");
const cubieOf = (s) => s.p.map((v, i) => v - s.n[i]);
const label = (st) => ({ size: st.size, stickers: st.stickers.map((s, i) => ({ ...s, c: "s" + i })) });
/** Stickers (from a solved cube) that the algorithm moves somewhere else. */
function movedCubies(size, alg) {
  const start = label(solved(size));
  const end = applyAlg(start, alg);
  const pos = new Map(end.stickers.map((s) => [s.c, key(s.p) + "|" + key(s.n)]));
  return start.stickers.filter((s) => pos.get(s.c) !== key(s.p) + "|" + key(s.n)).map(cubieOf);
}
const sameCubie = (a, b) => key(a) === key(b);
const row = (st, f, r = 0) => faceGrid(st, f)[r];
const centre = (st, f) => faceGrid(st, f)[1][1];
const U = (st) => faceGrid(st, "U");
const rep = (alg, n) => Array(n).fill(alg).join(" ");
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const T_PERM = "R U R' U' R' F R2 U' R' U' R U R' F'";

// ---------- 1. notation directions ----------
section("1. Notation turns the right way (white top, green front, red right)");
{
  const w = (alg) => applyAlg(solved(3, WHITE_TOP), alg);
  check("R brings the front face up", faceGrid(w("R"), "U").every((r) => r[2] === "G"));
  check("L brings the back face up", faceGrid(w("L"), "U").every((r) => r[0] === "B"));
  check("U brings the right face to the front", row(w("U"), "F").every((c) => c === "R"));
  check("D brings the left face to the front", row(w("D"), "F", 2).every((c) => c === "O"));
  check("F brings the left face up", row(w("F"), "U", 2).every((c) => c === "O"));
  check("B brings the right face up", row(w("B"), "U", 0).every((c) => c === "R"));
  check("R' undoes R, R2 = R R", isSolved(w("R R'")) && isSolved(w("R2 R R")));
  check("x turns the whole cube like R", faceGrid(w("x"), "U").flat().every((c) => c === "G"));
  check("y turns the whole cube like U", faceGrid(w("y"), "F").flat().every((c) => c === "R"));
  check("z turns the whole cube like F", faceGrid(w("z"), "U").flat().every((c) => c === "O"));
  const w4 = (alg) => applyAlg(solved(4, WHITE_TOP), alg);
  check("Rw turns two layers", faceGrid(w4("Rw"), "U").every((r) => r.join("") === "WWGG"));
  check("2R turns only the inner slice", faceGrid(w4("2R"), "U").every((r) => r.join("") === "WWGW"));
  check("(R U R' U') × 6 returns to solved", isSolved(w(rep(ALGS.sexy, 6))));
  // The T-perm is famous: it swaps the left/right top edges and the two right top corners.
  const t = movedCubies(3, T_PERM);
  const allowed = [[-2, 2, 0], [2, 2, 0], [2, 2, 2], [2, 2, -2]];
  check("Known T-perm only swaps UL↔UR edges and UFR↔UBR corners", t.length > 0 && t.every((c) => allowed.some((a) => sameCubie(a, c))));
}

// ---------- 2. each algorithm only touches what it should ----------
section("2. Each algorithm only moves the pieces it should");
{
  const onlyTop = (size, alg, extra = []) =>
    movedCubies(size, alg).every((c) => c[1] === size - 1 || extra.some((e) => sameCubie(e, c)));
  check("Middle-layer (right) keeps the first layer + other slots", onlyTop(3, ALGS.middleRight, [[2, 0, 2]]));
  check("Middle-layer (left) keeps the first layer + other slots", onlyTop(3, ALGS.middleLeft, [[-2, 0, 2]]));
  check("Yellow cross alg keeps the first two layers", onlyTop(3, ALGS.yellowCross));
  check("Sune keeps the first two layers", onlyTop(3, ALGS.sune));
  check("A-perm keeps the first two layers", onlyTop(3, ALGS.aPerm));
  check("U-perm a keeps the first two layers", onlyTop(3, ALGS.uPermA));
  check("U-perm b keeps the first two layers", onlyTop(3, ALGS.uPermB));
  const a = applyAlg(solved(3), ALGS.aPerm);
  check("A-perm keeps the top face yellow (no twisting)", U(a).flat().every((c) => c === "Y"));
  check("A-perm moves only corners", movedCubies(3, ALGS.aPerm).every((c) => c.every((v) => Math.abs(v) === 2)));
  for (const k of ["uPermA", "uPermB"]) {
    const m = movedCubies(3, ALGS[k]);
    check(`${k} moves only top edges, keeps the top yellow`, m.every((c) => c.filter((v) => v === 0).length === 1) && U(applyAlg(solved(3), ALGS[k])).flat().every((c) => c === "Y"));
  }
}

// ---------- 3. the cases each algorithm is taught for ----------
section("3. Each algorithm solves the case the guide describes");
{
  // Middle layer: edge at top-front, front colour matches the front centre.
  for (const [k, side] of [["middleRight", "R"], ["middleLeft", "L"]]) {
    const st = applyAlg(solved(3), invert(ALGS[k]));
    const ok = row(st, "F")[1] === centre(st, "F") && U(st)[2][1] === centre(st, side);
    check(`${k}: top colour matches the ${side === "R" ? "right" : "left"} centre`, ok);
  }
  // Popping stuck pieces out
  const track = (alg, from, n) => {
    const st = label(solved(3));
    const id = st.stickers.find((s) => key(s.p) === key(from) && key(s.n) === key(n)).c;
    return applyAlg(st, alg).stickers.find((s) => s.c === id);
  };
  check("Stuck corner: R U R' U' lifts the bottom-front-right corner to the top", cubieOf(track(ALGS.sexy, [2, -3, 2], [0, -1, 0]))[1] === 2);
  check("Stuck edge: the 'go right' alg lifts the front-right edge to the top", cubieOf(track(ALGS.middleRight, [2, 0, 3], [0, 0, 1]))[1] === 2);
  // Corner insertion takes 1, 3 or 5 repeats, one for each twist of the corner.
  const twists = new Set();
  for (const k of [1, 3, 5]) {
    const st = applyAlg(solved(3), invert(rep(ALGS.sexy, k)));
    const firstLayerOk = faceGrid(st, "D").flat().filter((c) => c === "W").length === 8;
    const where = ["U", "F", "R"].find((f) => {
      const g = faceGrid(st, f);
      return f === "U" ? g[2][2] === "W" : f === "F" ? g[0][2] === "W" : g[0][0] === "W";
    });
    if (firstLayerOk && where) twists.add(where);
  }
  check("Corner insert: 1, 3 and 5 repeats cover all three twists", twists.size === 3, [...twists].join());
}

// ---------- 4. full last-layer solves, following the written rules ----------
function solveLastLayer(start, { parity = false } = {}) {
  const N = start.size;
  let s = start;
  const log = { cross: 0, sune: 0, aperm: 0, uperm: 0, oll: 0, pll: 0 };
  const yEdges = (st) => {
    const g = U(st);
    return { B: g[0][1] === "Y", L: g[1][0] === "Y", R: g[1][N - 1] === "Y", F: g[N - 1][1] === "Y" };
  };
  const nYE = (st) => Object.values(yEdges(st)).filter(Boolean).length;
  // Step 4: yellow cross (+ OLL parity on 4×4)
  for (let i = 0; N > 2 && i < 6 && nYE(s) < 4; i++) {
    if (nYE(s) % 2 === 1) {
      if (!parity) return { ok: false, why: "odd edges on 3×3" };
      let t = 0;
      while (yEdges(s).F && t < 4) { s = applyAlg(s, "U"); t++; }
      s = applyAlg(s, ALGS.ollParity); log.oll++;
      continue;
    }
    if (nYE(s) === 2) {
      let t = 0;
      const good = () => { const e = yEdges(s); return (e.L && e.R) || (e.B && e.L); };
      while (!good() && t < 4) { s = applyAlg(s, "U"); t++; }
    }
    s = applyAlg(s, ALGS.yellowCross); log.cross++;
  }
  if (N > 2 && nYE(s) < 4) return { ok: false, why: "cross" };
  // Step 5: Sune
  const corners = (st) => { const g = U(st); return [g[0][0], g[0][N - 1], g[N - 1][0], g[N - 1][N - 1]].filter((c) => c === "Y").length; };
  for (let i = 0; i < 4 && corners(s) < 4; i++) {
    const k = corners(s);
    let found = false;
    for (let t = 0; t < 4 && !found; t++) {
      const g = U(s);
      const leftSticker = row(s, "L")[N - 1], frontSticker = row(s, "F")[0];
      const cond = k === 1 ? g[N - 1][0] === "Y" : k === 0 ? leftSticker === "Y" : frontSticker === "Y";
      if (cond) found = true; else s = applyAlg(s, "U");
    }
    if (!found) return { ok: false, why: "sune rule" };
    s = applyAlg(s, ALGS.sune); log.sune++;
  }
  if (corners(s) < 4 || (N > 2 && nYE(s) < 4)) return { ok: false, why: "yellow face" };
  if (log.sune > 3) return { ok: false, why: "more than 3 Sunes" };
  // Step 6: headlights
  const hl = (st, f) => { const r = row(st, f); return r[0] === r[N - 1]; };
  const allHl = (st) => ["F", "R", "B", "L"].every((f) => hl(st, f));
  for (let i = 0; i < 4 && !allHl(s); i++) {
    for (let y = 0; y < 4 && !hl(s, "B"); y++) s = applyAlg(s, "y");
    s = applyAlg(s, ALGS.aPerm); log.aperm++;
  }
  if (!allHl(s) || log.aperm > 3) return { ok: false, why: "headlights" };
  // Align the top with the rest (2×2: with the bottom layer; others: with the centres)
  const ref = (st, f) => (N === 2 ? row(st, f, 1)[0] : centre(st, f));
  for (let t = 0; t < 4 && row(s, "F")[0] !== ref(s, "F"); t++) s = applyAlg(s, "U");
  if (N === 2) return { ok: isSolved(s), why: "2×2 final", log };
  // Step 7: edges (+ PLL parity on 4×4)
  const stepSeven = (st) => {
    if (isSolved(st)) return st;
    const solvedSide = () => ["B"].every((f) => row(st, f).every((c) => c === centre(st, f)));
    let y = 0;
    while (!solvedSide() && y < 4) { st = applyAlg(st, "y"); y++; }
    if (!solvedSide()) { st = applyAlg(st, ALGS.uPermA); log.uperm++; y = 0; while (!solvedSide() && y < 4) { st = applyAlg(st, "y"); y++; } }
    if (!solvedSide()) return null;
    const front = row(st, "F")[1];
    if (front === centre(st, "R")) { st = applyAlg(st, ALGS.uPermA); log.uperm++; }
    else if (front === centre(st, "L")) { st = applyAlg(st, ALGS.uPermB); log.uperm++; }
    return isSolved(st) ? st : null;
  };
  let done = stepSeven(s);
  if (!done && parity) {
    // Put two opposite swapped edges front/back if there are some; otherwise any side.
    for (let y = 0; y < 4; y++) {
      const t = applyAlg(s, "y ".repeat(y));
      if (row(t, "F")[1] === centre(t, "B") && row(t, "B")[1] === centre(t, "F")) { s = t; break; }
    }
    s = applyAlg(s, ALGS.pllParity); log.pll++;
    for (let t = 0; t < 4 && row(s, "F")[0] !== centre(s, "F"); t++) s = applyAlg(s, "U");
    done = stepSeven(s);
  }
  return { ok: !!done, why: "edges", log };
}

function randomLL(size, ops, n = 25) {
  let s = solved(size, YELLOW_TOP);
  for (let i = 0; i < n; i++) s = applyAlg(s, rand(ops));
  return s;
}
const conj = (a) => [a, `y ${a} y'`, `y2 ${a} y2`, `y' ${a} y`];

section("4. Following the guide's rules solves every random last layer");
{
  const ops3 = ["U", "U'", "U2", ...[ALGS.sune, ALGS.aPerm, ALGS.uPermA, ALGS.yellowCross, T_PERM].flatMap(conj)];
  let ok = 0, worst = {};
  const RUNS = 3000;
  for (let i = 0; i < RUNS; i++) {
    const r = solveLastLayer(randomLL(3, ops3));
    if (r.ok) ok++; else worst = r;
  }
  check(`3×3: ${ok}/${RUNS} random last layers solved by steps 4–7`, ok === RUNS, worst.why);

  const ops2 = ["U", "U'", ...[ALGS.sune, ALGS.aPerm, T_PERM].flatMap(conj)];
  ok = 0;
  for (let i = 0; i < 1500; i++) if (solveLastLayer(randomLL(2, ops2)).ok) ok++;
  check(`2×2: ${ok}/1500 random last layers solved by steps 2–3`, ok === 1500);

  const ops4 = ["U", "U'", ...[ALGS.sune, ALGS.aPerm, ALGS.uPermA, ALGS.yellowCross, T_PERM, ALGS.ollParity, ALGS.pllParity].flatMap(conj)];
  ok = 0;
  let oll = 0, pll = 0;
  for (let i = 0; i < 400; i++) {
    const r = solveLastLayer(randomLL(4, ops4, 20), { parity: true });
    if (r.ok) { ok++; if (r.log.oll) oll++; if (r.log.pll) pll++; }
  }
  check(`4×4: ${ok}/400 random last layers solved (OLL parity used ${oll}×, PLL parity ${pll}×)`, ok === 400 && oll > 0 && pll > 0);
}

// ---------- 5. 4×4 reduction ----------
section("5. 4×4 reduction steps");
{
  const centresOk = (st) =>
    ["U", "D", "F", "B", "R", "L"].every((f) => { const g = faceGrid(st, f); const c = [g[1][1], g[1][2], g[2][1], g[2][2]]; return c.every((x) => x === c[0]); });
  for (const k of ["pairEdge", "lastTwoEdges", "ollParity", "pllParity"]) check(`${k} keeps every centre solved`, centresOk(applyAlg(solved(4), ALGS[k])));

  // Pairing: B on the front-right (top half, facing front), A on the front-left (bottom half).
  const lab = label(solved(4));
  const idA = lab.stickers.find((s) => key(s.p) === "3,-1,4").c; // FR bottom wing
  const idB = lab.stickers.find((s) => key(s.p) === "3,1,4").c; // FR top wing
  const split = applyAlg(lab, "Dw'");
  const at = (st, id) => st.stickers.find((s) => s.c === id);
  const a0 = at(split, idA), b0 = at(split, idB);
  check("Pairing setup: pieces at front-left bottom and front-right top", key(cubieOf(a0)) === "-3,-1,3" && key(cubieOf(b0)) === "3,1,3");
  const paired = applyAlg(split, ALGS.pairEdge);
  const a1 = at(paired, idA), b1 = at(paired, idB);
  const ca = cubieOf(a1), cb = cubieOf(b1);
  check("Pairing: the two pieces end up joined in the top layer", ca[1] === 3 && cb[1] === 3 && key(a1.n) === key(b1.n) && [0, 1, 2].filter((i) => ca[i] !== cb[i]).length === 1);
  const edgeWings = (cy, x, z) => lab.stickers.filter((s) => { const c = cubieOf(s); return Math.abs(c[1]) === 3 && c[1] === cy && ((Math.abs(c[0]) === 1 && c[2] === z) || (Math.abs(c[2]) === 1 && c[0] === x)) && s.n[1] === Math.sign(cy); });
  const stillPaired = (ids, st) => {
    const ss = ids.map((id) => at(st, id));
    const cs = ss.map(cubieOf);
    return key(ss[0].n) === key(ss[1].n) && [0, 1, 2].filter((i) => cs[0][i] !== cs[1][i]).length === 1 && cs.every((c) => c.filter((v) => Math.abs(v) === 3).length === 2);
  };
  const afterPair = applyAlg(lab, ALGS.pairEdge);
  const results = {};
  for (const [name, cy, x, z] of [["UF", 3, 9, 3], ["UB", 3, 9, -3], ["UL", 3, -3, 9], ["UR", 3, 3, 9], ["DF", -3, 9, 3], ["DB", -3, 9, -3], ["DL", -3, -3, 9], ["DR", -3, 3, 9]]) {
    const ids = edgeWings(cy, x, z).map((s) => s.c);
    results[name] = stillPaired(ids, afterPair);
  }
  const broken = Object.entries(results).filter(([, v]) => !v).map(([k]) => k);
  check("Pairing: only the top-back (UB) stored edge gets split", broken.length === 1 && broken[0] === "UB", broken.join(","));

  // Last two edges: the case is FL/FR each holding one piece of both edges.
  const st = applyAlg(solved(4), invert(ALGS.lastTwoEdges));
  const g = (f) => faceGrid(st, f);
  const fl = [g("F")[1][0] + g("L")[1][3], g("F")[2][0] + g("L")[2][3]];
  const fr = [g("F")[1][3] + g("R")[1][0], g("F")[2][3] + g("R")[2][0]];
  check("Last two edges: top halves match, bottom halves match", fl[0] === fr[0] && fl[1] === fr[1] && fl[0] !== fl[1]);

  const oll = applyAlg(solved(4), ALGS.ollParity);
  const bottomOk = (s) => faceGrid(s, "D").flat().every((c) => c === "W") && ["F", "R", "B", "L"].every((f) => faceGrid(s, f).slice(1).every((r) => r.every((c) => c === r[1])));
  check("OLL parity keeps the bottom three layers", bottomOk(oll));
  check("OLL parity flips the front edge pair (yellow ends up facing front)", row(oll, "F")[1] === "Y" && row(oll, "F")[2] === "Y" && U(oll)[3][1] !== "Y");
  check("OLL parity leaves the other top edges yellow-up", U(oll)[0][1] === "Y" && U(oll)[1][0] === "Y" && U(oll)[1][3] === "Y");
  const pll = applyAlg(solved(4), ALGS.pllParity);
  check("PLL parity keeps the bottom three layers", bottomOk(pll));
  const pllU2 = applyAlg(pll, "U2");
  check("PLL parity swaps the front and back edge pairs (then U2)", row(pllU2, "F")[1] === "B" && row(pllU2, "B")[1] === "G" && row(pllU2, "R")[1] === "O" && row(pllU2, "F")[0] === "G");
}

console.log(failures ? `\n${failures} check(s) FAILED` : "\nAll checks passed ✔");
process.exit(failures ? 1 : 0);
