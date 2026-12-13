"use client";

import { useState } from "react";
import { applyAlg, invert } from "@/lib/cube";
import { buildState, IsoCube, TopView, topPattern } from "./CubeView";
import { faceOf } from "./Alg";

const FACES = ["U", "D", "R", "L", "F", "B"];
const EXTRA = ["x", "y", "z"];

/** A playground: press moves and watch what they do. */
export default function MovePad() {
  const [history, setHistory] = useState<string[]>([]);
  const state = applyAlg(buildState({ size: 3, scheme: "white" }), history.join(" "));
  const push = (m: string) => setHistory((h) => [...h, m]);

  return (
    <div className="movepad">
      <div className="movepad-cube">
        <div className="movepad-iso">
          <IsoCube state={state} />
        </div>
        <div className="movepad-top">
          <TopView pattern={topPattern(state)} />
          <span>top view</span>
        </div>
      </div>
      <div className="movepad-side">
        <div className="movepad-grid">
          {[...FACES, ...EXTRA].map((f) => (
            <div key={f} className="movepad-group">
              {[f, f + "'", f + "2"].map((m) => (
                <button key={m} type="button" data-face={faceOf(m)} onClick={() => push(m)}>
                  {m}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="movepad-history" aria-live="polite">
          {history.length ? history.join(" ") : <em>Press a move to start…</em>}
        </div>
        <div className="movepad-actions">
          <button type="button" onClick={() => setHistory((h) => h.slice(0, -1))} disabled={!history.length}>
            Undo
          </button>
          <button
            type="button"
            onClick={() => setHistory((h) => [...h, ...invert(h.join(" ")).split(" ")])}
            disabled={!history.length}
          >
            Reverse it all
          </button>
          <button type="button" onClick={() => setHistory([])} disabled={!history.length}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
