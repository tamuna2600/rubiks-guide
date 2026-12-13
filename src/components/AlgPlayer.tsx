"use client";

import { useEffect, useMemo, useState } from "react";
import { applyMove, invert, parse } from "@/lib/cube";
import { buildState, IsoCube, TopView, topPattern, type Mask, type Scheme } from "./CubeView";
import { faceOf } from "./Alg";
import styles from "./AlgPlayer.module.css";

interface Props {
  alg: string;
  name?: string;
  size?: number;
  scheme?: Scheme;
  mask?: Mask;
  view?: "iso" | "top" | "both";
  /** Moves that create the starting position. Defaults to the inverse of the algorithm. */
  setup?: string;
  note?: string;
  color?: string;
}

const CONFETTI = ["#ff4d5e", "#ff9a3c", "#ffd23f", "#2ecc71", "#3d8bff", "#9b6bff", "#ff6fb5"];

export default function AlgPlayer({ alg, name, size = 3, scheme = "yellow", mask = "none", view = "iso", setup, note, color }: Props) {
  const moves = useMemo(() => parse(alg), [alg]);
  const states = useMemo(() => {
    const start = buildState({ size, scheme, mask, setup: setup ?? invert(alg) });
    const list = [start];
    for (const m of moves) list.push(applyMove(list[list.length - 1], m));
    return list;
  }, [alg, moves, size, scheme, mask, setup]);

  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [party, setParty] = useState(0); // bumps to replay the confetti

  useEffect(() => {
    if (!playing) return;
    if (step >= moves.length) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => setStep((s) => s + 1), 600);
    return () => clearTimeout(id);
  }, [playing, step, moves.length]);

  const done = step === moves.length;
  useEffect(() => {
    if (done) setParty((p) => p + 1);
  }, [done]);

  const go = (n: number) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(moves.length, n)));
  };
  const togglePlay = () => {
    if (done) setStep(0);
    setPlaying((p) => !p || done);
  };

  const state = states[step];

  return (
    <div className={styles.player} style={color ? { ["--player" as string]: color } : undefined}>
      {name && (
        <div className={styles.head}>
          <span className={styles.name}>{name}</span>
          <span className={styles.counter}>
            {step}/{moves.length}
          </span>
        </div>
      )}
      <div className={styles.stage}>
        {done && step > 0 && (
          <div className={styles.confetti} key={party} aria-hidden>
            {Array.from({ length: 16 }, (_, i) => (
              <i
                key={i}
                style={{
                  background: CONFETTI[i % CONFETTI.length],
                  ["--a" as string]: `${(i / 16) * 360}deg`,
                  ["--d" as string]: `${70 + (i % 4) * 18}px`,
                }}
              />
            ))}
          </div>
        )}
        <div className={styles.views} data-view={view}>
          {view !== "top" && (
            <div className={styles.view}>
              <IsoCube state={state} />
            </div>
          )}
          {view !== "iso" && (
            <div className={`${styles.view} ${styles.top}`}>
              <TopView pattern={topPattern(state)} />
              <span className={styles.viewLabel}>top view · back is up</span>
            </div>
          )}
        </div>
        {done && step > 0 && <span className={styles.badge}>Done! 🎉</span>}
      </div>

      <div className={styles.progress} aria-hidden>
        <span style={{ width: `${(step / moves.length) * 100}%` }} />
      </div>

      <ol className={styles.moves} aria-label="Algorithm moves">
        {moves.map((m, i) => (
          <li key={i}>
            <button
              type="button"
              className={styles.move}
              data-face={faceOf(m.text)}
              data-state={i < step ? "done" : i === step && !done ? "next" : "todo"}
              onClick={() => go(i + 1)}
              title={`Jump to after ${m.text}`}
            >
              {m.text}
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.controls}>
        <button type="button" onClick={() => go(0)} aria-label="Back to start" disabled={step === 0}>
          ⏮
        </button>
        <button type="button" onClick={() => go(step - 1)} aria-label="Previous move" disabled={step === 0}>
          ◀
        </button>
        <button type="button" className={styles.play} onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
          {playing ? "❚❚ Pause" : done ? "↺ Again" : "▶ Play"}
        </button>
        <button type="button" onClick={() => go(step + 1)} aria-label="Next move" disabled={done}>
          ▶
        </button>
        <button type="button" onClick={() => go(moves.length)} aria-label="Jump to end" disabled={done}>
          ⏭
        </button>
      </div>
      {note && <p className={styles.note}>{note}</p>}
    </div>
  );
}
