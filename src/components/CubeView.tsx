import {
  applyAlg,
  faceGrid,
  solved,
  WHITE_TOP,
  YELLOW_TOP,
  type Color,
  type CubeState,
  type Sticker,
  type Vec,
} from "@/lib/cube";
import styles from "./CubeView.module.css";

export const STICKER_COLORS: Record<Color, string> = {
  W: "#fbfaf5",
  Y: "#ffd23f",
  G: "#2ecc71",
  B: "#3d8bff",
  R: "#ff4d5e",
  O: "#ff9a3c",
  X: "#d6d0e0",
};

/**
 * Masks grey out pieces that don't matter for a step, so the reader can focus.
 * They are applied to the solved cube before the setup moves, so colours travel
 * with their pieces.
 */
export type Mask =
  | "none"
  | "centers" // only centre pieces
  | "topCross" // white cross on top (white-top scheme)
  | "firstLayer" // bottom layer + centres
  | "f2l" // bottom two layers + centres
  | "llEdgesYellow" // F2L + yellow stickers on top edges/centre
  | "llYellow"; // F2L + all yellow stickers on top

export type Scheme = "yellow" | "white";

function maskSticker(s: Sticker, size: number, mask: Mask): Sticker {
  if (mask === "none") return s;
  const max = size - 1;
  const c = [0, 1, 2].map((i) => s.p[i] - s.n[i]) as Vec; // cubie centre
  const outer = c.filter((v) => Math.abs(v) === max).length; // 1 = centre, 2 = edge, 3 = corner
  const isCenter = outer === 1;
  const isEdge = outer === 2;
  const grey = { ...s, c: "X" as Color };
  const y = c[1];
  switch (mask) {
    case "centers":
      return isCenter ? s : grey;
    case "topCross":
      return isCenter || (y === max && isEdge) ? s : grey;
    case "firstLayer":
      return isCenter || y === -max ? s : grey;
    case "f2l":
      return isCenter || y < max ? s : grey;
    case "llEdgesYellow":
      if (y < max) return s;
      return (isCenter || isEdge) && s.c === "Y" ? s : grey;
    case "llYellow":
      if (y < max) return s;
      return s.c === "Y" ? s : grey;
  }
}

export interface BuildOptions {
  size?: number;
  scheme?: Scheme;
  mask?: Mask;
  setup?: string;
}

export function buildState({ size = 3, scheme = "yellow", mask = "none", setup = "" }: BuildOptions): CubeState {
  const base = solved(size, scheme === "white" ? WHITE_TOP : YELLOW_TOP);
  const masked: CubeState = { size, stickers: base.stickers.map((s) => maskSticker(s, size, mask)) };
  return setup.trim() ? applyAlg(masked, setup) : masked;
}

// ---------- Isometric view (shows U, F and R faces) ----------

const C30 = Math.cos(Math.PI / 6);
const project = ([x, y, z]: Vec): [number, number] => [(x - z) * C30, (x + z) / 2 - y];
const pts = (vs: Vec[]) => vs.map((v) => project(v).map((n) => n.toFixed(3)).join(",")).join(" ");

export function IsoCube({ state, label }: { state: CubeState; label?: string }) {
  const N = state.size;
  const pad = 0.35;
  const w = 4 * N * C30 + pad * 2;
  const h = 4 * N + pad * 2;
  const faces: { n: Vec; corners: Vec[] }[] = [
    { n: [0, 1, 0], corners: [[-N, N, -N], [N, N, -N], [N, N, N], [-N, N, N]] },
    { n: [0, 0, 1], corners: [[-N, N, N], [N, N, N], [N, -N, N], [-N, -N, N]] },
    { n: [1, 0, 0], corners: [[N, N, N], [N, N, -N], [N, -N, -N], [N, -N, N]] },
  ];
  const visible = state.stickers.filter((s) => s.n[0] + s.n[1] + s.n[2] === 1 && s.n.every((v) => v >= 0));
  const h2 = 0.86;
  return (
    <svg
      className={styles.svg}
      viewBox={`${(-w / 2).toFixed(3)} ${(-h / 2).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}`}
      role="img"
      aria-label={label ?? `${N}×${N} cube`}
    >
      {faces.map((f, i) => (
        <polygon key={i} points={pts(f.corners)} className={styles.body} />
      ))}
      {visible.map((s, i) => {
        const axis = s.n.findIndex((v) => v !== 0);
        const [a, b] = [0, 1, 2].filter((k) => k !== axis);
        const corner = (da: number, db: number): Vec => {
          const v = [...s.p] as Vec;
          v[a] += da * h2;
          v[b] += db * h2;
          return v;
        };
        return (
          <polygon
            key={i}
            points={pts([corner(1, 1), corner(1, -1), corner(-1, -1), corner(-1, 1)])}
            fill={STICKER_COLORS[s.c]}
            className={styles.sticker}
          />
        );
      })}
    </svg>
  );
}

// ---------- Top view (U face plus the top row of each side) ----------

export interface TopPattern {
  n: number;
  u: string; // row-major, back row first
  f?: string; // left → right
  b?: string; // left → right, as seen from above
  l?: string; // back → front
  r?: string; // back → front
}

export function topPattern(state: CubeState): TopPattern {
  const j = (a: Color[]) => a.join("");
  return {
    n: state.size,
    u: faceGrid(state, "U").flat().join(""),
    f: j(faceGrid(state, "F")[0]),
    b: j([...faceGrid(state, "B")[0]].reverse()),
    l: j(faceGrid(state, "L")[0]),
    r: j([...faceGrid(state, "R")[0]].reverse()),
  };
}

const toColor = (ch: string | undefined) => STICKER_COLORS[(ch && ch in STICKER_COLORS ? ch : "X") as Color];

export function TopView({ pattern, label }: { pattern: TopPattern; label?: string }) {
  const { n, u, f, b, l, r } = pattern;
  const t = 0.34; // strip thickness
  const g = 0.12; // gap between face and strip
  const o = t + g;
  const ins = 0.07;
  const cells = [];
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      cells.push(
        <rect
          key={`u${row}-${col}`}
          x={col + ins}
          y={row + ins}
          width={1 - ins * 2}
          height={1 - ins * 2}
          rx={0.12}
          fill={toColor(u[row * n + col])}
          className={styles.sticker}
        />,
      );
    }
  }
  const strip = (s: string | undefined, kind: "f" | "b" | "l" | "r") =>
    s
      ? [...s].map((ch, i) => {
          const common = { rx: 0.08, fill: toColor(ch), className: styles.sticker };
          const k = kind + i;
          if (kind === "b") return <rect key={k} {...common} x={i + ins} y={-o} width={1 - ins * 2} height={t} />;
          if (kind === "f") return <rect key={k} {...common} x={i + ins} y={n + g} width={1 - ins * 2} height={t} />;
          if (kind === "l") return <rect key={k} {...common} x={-o} y={i + ins} width={t} height={1 - ins * 2} />;
          return <rect key={k} {...common} x={n + g} y={i + ins} width={t} height={1 - ins * 2} />;
        })
      : null;
  const pad = o + 0.1;
  return (
    <svg
      className={styles.svg}
      viewBox={`${-pad} ${-pad} ${n + pad * 2} ${n + pad * 2}`}
      role="img"
      aria-label={label ?? "Top view of the cube"}
    >
      <rect x={-0.02} y={-0.02} width={n + 0.04} height={n + 0.04} rx={0.16} className={styles.body} />
      {cells}
      {strip(b, "b")}
      {strip(f, "f")}
      {strip(l, "l")}
      {strip(r, "r")}
    </svg>
  );
}

/** Convenience wrapper for static figures. */
export function Cube({
  size = 3,
  scheme = "yellow",
  mask = "none",
  setup = "",
  view = "iso",
  caption,
}: BuildOptions & { view?: "iso" | "top"; caption?: string }) {
  const state = buildState({ size, scheme, mask, setup });
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        {view === "iso" ? <IsoCube state={state} label={caption} /> : <TopView pattern={topPattern(state)} label={caption} />}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A hand-drawn top-view pattern, for "recognise this shape" figures. */
export function Pattern({ caption, ...pattern }: TopPattern & { caption?: string }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <TopView pattern={pattern} label={caption} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
