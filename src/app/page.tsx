import Link from "next/link";
import HeroCube from "@/components/HeroCube";
import Rainbow from "@/components/Rainbow";
import { buildState, IsoCube } from "@/components/CubeView";

const PUZZLES = [
  {
    href: "/notation",
    size: 3,
    title: "Notation",
    level: "Step 0",
    color: "var(--pink)",
    text: "What R, U' and F2 mean — with a cube you can turn right on the page.",
    setup: "R",
  },
  {
    href: "/2x2",
    size: 2,
    title: "2×2 Pocket Cube",
    level: "Easiest",
    color: "var(--blue)",
    text: "Only corners! A great warm-up that teaches moves you'll reuse on the 3×3.",
    setup: "R U' F2 R' U",
  },
  {
    href: "/3x3",
    size: 3,
    title: "3×3 Classic Cube",
    level: "Start here ★",
    color: "var(--yellow)",
    text: "The famous one. Solve it layer by layer in 7 steps with 7 short algorithms.",
    setup: "R U F' L D2 B'",
  },
  {
    href: "/4x4",
    size: 4,
    title: "4×4 & bigger",
    level: "Next challenge",
    color: "var(--green)",
    text: "Group the centres, pair the edges, then solve it like a 3×3 — plus two parity fixes.",
    setup: "Rw U2 F' Lw D R'",
  },
];

const TIPS = [
  { icon: "🔤", color: "var(--pink)", title: "Learn the letters first", text: "Ten minutes with R, U, F… saves hours of confusion. Every guide uses them." },
  { icon: "👀", color: "var(--blue)", title: "Watch, don't memorise", text: "Press play on the players and watch the pieces move. Seeing it beats memorising it." },
  { icon: "✋", color: "var(--green)", title: "Keep your grip steady", text: "Don't turn the whole cube in the middle of an algorithm. Pick a front and stick with it." },
  { icon: "🌀", color: "var(--orange)", title: "Oops is normal", text: "Scrambled it by accident? Everybody does. Restart the step and try again." },
];

const FLOATIES = [
  { top: "4%", left: "2%", r: "-12deg", delay: "0s", colors: ["--red", "--yellow", "--green", "--blue"] },
  { top: "8%", left: "84%", r: "10deg", delay: "-1.5s", colors: ["--orange", "--white", "--pink", "--yellow"] },
  { top: "80%", left: "6%", r: "18deg", delay: "-3s", colors: ["--green", "--blue", "--yellow", "--red"] },
  { top: "84%", left: "82%", r: "-8deg", delay: "-2.2s", colors: ["--purple", "--yellow", "--orange", "--green"] },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="eyebrow">🧩 A friendly cube-solving guide</span>
          <h1>
            <Rainbow text="Anyone can solve a Rubik's Cube!" />
          </h1>
          <p className="lede">
            You don&rsquo;t need to be a genius — you need a method. Pick your puzzle, follow the steps, and press{" "}
            <strong>play</strong> on any algorithm to watch exactly how it moves.
          </p>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/3x3">
              Solve the 3×3 →
            </Link>
            <Link className="btn" href="/notation">
              Learn the notation
            </Link>
          </div>
        </div>
        <div className="hero-stage">
          <div className="hero-blob" aria-hidden />
          {FLOATIES.map((f, i) => (
            <span
              key={i}
              className="floaty"
              aria-hidden
              style={{ top: f.top, left: f.left, animationDelay: f.delay, ["--r" as string]: f.r }}
            >
              {f.colors.map((c, j) => (
                <i key={j} style={{ background: `var(${c})` }} />
              ))}
            </span>
          ))}
          <HeroCube />
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>
            Choose your <span className="squiggle">puzzle</span>
          </h2>
          <p>
            Never solved one before? Read the notation page, then start with the 3×3 — or warm up on the 2×2. Bigger cubes
            build on everything you learn on the 3×3.
          </p>
        </div>
        <div className="puzzle-grid">
          {PUZZLES.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className="puzzle-card"
              style={{ ["--c" as string]: p.color, animationDelay: `${i * 80}ms` }}
            >
              <div className="thumb">
                <IsoCube state={buildState({ size: p.size, scheme: "white", setup: p.setup })} />
              </div>
              <span className="tag">{p.level}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>
            Before you <span className="squiggle">start</span>
          </h2>
        </div>
        <div className="tips">
          {TIPS.map((t) => (
            <div key={t.title} className="tip" style={{ ["--tip" as string]: t.color }}>
              <div className="tip-icon" aria-hidden>
                {t.icon}
              </div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
