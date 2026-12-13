// A small sticker-based simulator for N×N×N cubes.
// Coordinates: x → right, y → up, z → toward the viewer (front).
// A cubie centre sits on odd/even grid points in the range [-(N-1), N-1] (step 2);
// a sticker sits one unit further out along its face normal.

export type Vec = [number, number, number];
export type Color = "W" | "Y" | "G" | "B" | "R" | "O" | "X"; // X = grey / "don't care"

export interface Sticker {
  p: Vec; // sticker position
  n: Vec; // outward normal
  c: Color;
}

export interface CubeState {
  size: number;
  stickers: Sticker[];
}

export type FaceName = "U" | "D" | "R" | "L" | "F" | "B";

export const FACE_NORMALS: Record<FaceName, Vec> = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  R: [1, 0, 0],
  L: [-1, 0, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};

/** Default scheme: yellow on top, green in front (how most last-layer steps are shown). */
export const YELLOW_TOP: Record<FaceName, Color> = {
  U: "Y",
  D: "W",
  F: "G",
  B: "B",
  R: "O",
  L: "R",
};

/** White on top, green in front (the standard "solved" orientation). */
export const WHITE_TOP: Record<FaceName, Color> = {
  U: "W",
  D: "Y",
  F: "G",
  B: "B",
  R: "R",
  L: "O",
};

export function solved(size: number, scheme: Record<FaceName, Color> = YELLOW_TOP): CubeState {
  const stickers: Sticker[] = [];
  const max = size - 1;
  for (const face of Object.keys(FACE_NORMALS) as FaceName[]) {
    const n = FACE_NORMALS[face];
    const axis = n.findIndex((v) => v !== 0);
    const others = [0, 1, 2].filter((i) => i !== axis);
    for (let a = -max; a <= max; a += 2) {
      for (let b = -max; b <= max; b += 2) {
        const p: Vec = [0, 0, 0];
        p[axis] = n[axis] * size;
        p[others[0]] = a;
        p[others[1]] = b;
        stickers.push({ p, n: [...n] as Vec, c: scheme[face] });
      }
    }
  }
  return { size, stickers };
}

// Right-hand rotation by q quarter turns about an axis (0 = x, 1 = y, 2 = z).
function rot(v: Vec, axis: number, q: number): Vec {
  let [x, y, z] = v;
  const turns = ((q % 4) + 4) % 4;
  for (let i = 0; i < turns; i++) {
    if (axis === 0) [y, z] = [-z, y];
    else if (axis === 1) [x, z] = [z, -x];
    else [x, y] = [-y, x];
  }
  return [x, y, z];
}

export interface Move {
  axis: number;
  sign: 1 | -1; // which side of the cube the face is on
  from: number; // first layer counted from that face (1 = outer)
  to: number; // last layer (Infinity = whole cube rotation)
  q: number; // quarter turns, right-hand rule about the axis
  text: string;
}

const FACE_INFO: Record<string, { axis: number; sign: 1 | -1 }> = {
  R: { axis: 0, sign: 1 },
  L: { axis: 0, sign: -1 },
  U: { axis: 1, sign: 1 },
  D: { axis: 1, sign: -1 },
  F: { axis: 2, sign: 1 },
  B: { axis: 2, sign: -1 },
};

const ROTATIONS: Record<string, { axis: number; sign: 1 | -1 }> = {
  x: { axis: 0, sign: 1 },
  y: { axis: 1, sign: 1 },
  z: { axis: 2, sign: 1 },
};

/**
 * Parses standard notation: R U' F2, wide moves (Rw, r), inner slices (2R),
 * and whole-cube rotations (x, y, z). Parentheses are ignored.
 */
export function parse(alg: string): Move[] {
  const tokens = alg.replace(/[()]/g, " ").trim().split(/\s+/).filter(Boolean);
  return tokens.map((t) => {
    const m = /^(\d)?([URFDLBurfdlbxyz])(w)?(2|3)?('?)(2)?$/.exec(t);
    if (!m) throw new Error(`Cannot parse move "${t}"`);
    const [, slice, letter, wide, n1, prime, n2] = m;
    const amount = Number(n1 || n2 || 1) * (prime ? -1 : 1);
    let info: { axis: number; sign: 1 | -1 };
    let from = 1;
    let to = 1;
    if (ROTATIONS[letter]) {
      info = ROTATIONS[letter];
      to = Infinity;
    } else {
      const upper = letter.toUpperCase();
      info = FACE_INFO[upper];
      if (slice) {
        from = to = Number(slice);
      } else if (wide || letter !== upper) {
        to = 2;
      }
    }
    // A clockwise turn of a face is a negative right-hand turn about its outward normal.
    const q = -amount * info.sign;
    return { axis: info.axis, sign: info.sign, from, to, q, text: t };
  });
}

export function applyMove(state: CubeState, move: Move): CubeState {
  const { size } = state;
  const stickers = state.stickers.map((s) => {
    // cubie centre coordinate along the move axis
    const c = s.p[move.axis] - s.n[move.axis];
    const layer = (size - 1 - move.sign * c) / 2 + 1;
    if (layer < move.from || layer > move.to) return s;
    return { p: rot(s.p, move.axis, move.q), n: rot(s.n, move.axis, move.q), c: s.c };
  });
  return { size, stickers };
}

export function applyAlg(state: CubeState, alg: string | Move[]): CubeState {
  const moves = typeof alg === "string" ? parse(alg) : alg;
  return moves.reduce(applyMove, state);
}

export function invert(alg: string): string {
  return alg
    .replace(/[()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .reverse()
    .map((t) => (t.endsWith("2") || t.endsWith("2'") ? t.replace("'", "") : t.endsWith("'") ? t.slice(0, -1) : t + "'"))
    .join(" ");
}

const key = (v: Vec) => v.join(",");

/** Looks up the colour at a sticker position (returns undefined if none). */
export function colorAt(state: CubeState, p: Vec, n: Vec): Color | undefined {
  const k = key(p) + "|" + key(n);
  return state.stickers.find((s) => key(s.p) + "|" + key(s.n) === k)?.c;
}

/** Returns the face stickers as a row-major grid, viewed from outside that face. */
export function faceGrid(state: CubeState, face: FaceName): Color[][] {
  const N = state.size;
  const max = N - 1;
  const grid: Color[][] = Array.from({ length: N }, () => Array<Color>(N).fill("X"));
  // [column axis, column direction, row axis, row direction]
  const layout: Record<FaceName, [number, number, number, number]> = {
    U: [0, 1, 2, 1], // columns left→right along +x, rows back→front along +z
    D: [0, 1, 2, -1],
    F: [0, 1, 1, -1],
    B: [0, -1, 1, -1],
    R: [2, -1, 1, -1],
    L: [2, 1, 1, -1],
  };
  const [ca, cd, ra, rd] = layout[face];
  const n = FACE_NORMALS[face];
  for (const s of state.stickers) {
    if (key(s.n) !== key(n)) continue;
    const col = (cd * s.p[ca] + max) / 2;
    const row = (rd * s.p[ra] + max) / 2;
    grid[row][col] = s.c;
  }
  return grid;
}

export function isSolved(state: CubeState): boolean {
  return (Object.keys(FACE_NORMALS) as FaceName[]).every((f) => {
    const cells = faceGrid(state, f).flat();
    return cells.every((c) => c === cells[0]);
  });
}

export function sameState(a: CubeState, b: CubeState): boolean {
  return (Object.keys(FACE_NORMALS) as FaceName[]).every(
    (f) => faceGrid(a, f).flat().join("") === faceGrid(b, f).flat().join(""),
  );
}
