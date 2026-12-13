"use client";

import { useEffect, useMemo, useState } from "react";
import { applyMove, invert, parse } from "@/lib/cube";
import { buildState, IsoCube } from "./CubeView";

const SCRAMBLE = "R U F' L2 D B' R2 U' F L' D2 B";

/** Scrambles, pauses, then solves itself, forever. */
export default function HeroCube() {
  const states = useMemo(() => {
    const moves = parse(`${SCRAMBLE} ${invert(SCRAMBLE)}`);
    const list = [buildState({ size: 3, scheme: "white" })];
    for (const m of moves) list.push(applyMove(list[list.length - 1], m));
    return list;
  }, []);
  const [i, setI] = useState(0);
  const half = (states.length - 1) / 2;

  useEffect(() => {
    const pause = i === 0 || i === half;
    const id = setTimeout(() => setI((n) => (n + 1) % (states.length - 1)), pause ? 1600 : 330);
    return () => clearTimeout(id);
  }, [i, half, states.length]);

  return (
    <div className="hero-cube">
      <IsoCube state={states[i]} label="An animated cube scrambling and solving itself" />
      <p className="hero-cube-caption">{i === 0 ? "solved" : i < half ? "scrambling…" : i === half ? "scrambled" : "solving…"}</p>
    </div>
  );
}
