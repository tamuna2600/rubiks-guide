import type { Metadata } from "next";
import Link from "next/link";
import MovePad from "@/components/MovePad";
import Rainbow from "@/components/Rainbow";
import { buildState, IsoCube } from "@/components/CubeView";
import Alg from "@/components/Alg";
import { ALGS } from "@/lib/algorithms";

export const metadata: Metadata = { title: "Cube notation" };

const FACES = [
  { m: "R", what: "Right face, clockwise" },
  { m: "L", what: "Left face, clockwise" },
  { m: "U", what: "Up (top) face, clockwise" },
  { m: "D", what: "Down (bottom) face, clockwise" },
  { m: "F", what: "Front face, clockwise" },
  { m: "B", what: "Back face, clockwise" },
];

export default function Notation() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">🔤 Step 0 · 10 minutes</span>
        <h1>
          <Rainbow text="How to read cube notation" />
        </h1>
        <p className="lede">
          Every cube guide — including this one — writes moves as letters. Learn six letters and three symbols and you can
          read any algorithm.
        </p>
      </header>

      <section className="section">
        <div className="section-head">
          <h2>
            The six <span className="squiggle">faces</span>
          </h2>
          <p>
            Hold the cube with one face pointing at you. That&rsquo;s the <strong>F</strong>ront. The others are named from
            where you&rsquo;re looking: <strong>U</strong>p, <strong>D</strong>own, <strong>L</strong>eft,{" "}
            <strong>R</strong>ight and <strong>B</strong>ack. A letter on its own means &ldquo;turn that face a quarter turn{" "}
            <strong>clockwise</strong>, as if you were looking straight at that face&rdquo;.
          </p>
        </div>
        <div className="move-table">
          {FACES.map(({ m, what }) => (
            <div key={m} className="move-card" data-face={m}>
              <div className="letter">{m}</div>
              <div className="what">{what}</div>
              <div className="mini">
                <IsoCube state={buildState({ size: 3, scheme: "white", setup: m })} label={`Cube after ${m}`} />
              </div>
            </div>
          ))}
        </div>
        <div className="legend" aria-label="Move key colours">
          <span>On this site, move keys are colour-coded:</span>
          {["R", "L", "U", "D", "F", "B", "x"].map((m) => (
            <span key={m}>
              <Alg>{m}</Alg>
            </span>
          ))}
          <span>(x, y, z = turn the whole cube)</span>
        </div>
        <div className="callout pink">
          <span className="callout-icon" aria-hidden>⚠️</span>
          <p>
            <strong>Watch out:</strong> &ldquo;clockwise&rdquo; is always judged <em>from that face&rsquo;s side</em>. So{" "}
            <strong>L</strong> turns the top of the left side towards you — the opposite of how <strong>R</strong> looks
            from the front. Same for <strong>D</strong> vs <strong>U</strong> and <strong>B</strong> vs <strong>F</strong>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>
            The three <span className="squiggle">modifiers</span>
          </h2>
        </div>
        <div className="rules">
          <div className="rule">
            <code>R</code>
            <p>No symbol: a quarter turn clockwise.</p>
          </div>
          <div className="rule">
            <code>R&apos;</code>
            <p>
              An apostrophe (say &ldquo;R prime&rdquo;): a quarter turn <strong>counter-clockwise</strong>. It undoes R.
            </p>
          </div>
          <div className="rule">
            <code>R2</code>
            <p>A 2: a half turn (180°). Direction doesn&rsquo;t matter.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>
            Try it <span className="squiggle">yourself</span>
          </h2>
          <p>
            Press moves and watch the cube. Try the most famous sequence in cubing, <Alg>{ALGS.sexy}</Alg> — do it six times
            and the cube comes back solved!
          </p>
        </div>
        <MovePad />
      </section>

      <section className="section">
        <div className="section-head">
          <h2>
            Extra notation for <span className="squiggle">later</span>
          </h2>
          <p>You won&rsquo;t need these for the 2×2 or 3×3 beginner methods, but they show up in the 4×4 guide.</p>
        </div>
        <div className="rules">
          <div className="rule">
            <code>x y z</code>
            <p>
              Turn the <em>whole cube</em>. <strong>x</strong> follows R, <strong>y</strong> follows U, <strong>z</strong>{" "}
              follows F.
            </p>
          </div>
          <div className="rule">
            <code>Rw</code>
            <p>
              &ldquo;Wide&rdquo;: turn the outer face <em>and</em> the layer next to it together. Sometimes written as a
              lowercase <strong>r</strong>.
            </p>
          </div>
          <div className="rule">
            <code>2R</code>
            <p>Turn only the second layer in from the right — an inner slice on 4×4 and bigger cubes.</p>
          </div>
        </div>
        <p style={{ marginTop: "2rem", fontWeight: 700 }}>
          Ready? Head to the <Link href="/3x3">3×3 guide</Link> or warm up with the <Link href="/2x2">2×2</Link>. 🚀
        </p>
      </section>
    </div>
  );
}
