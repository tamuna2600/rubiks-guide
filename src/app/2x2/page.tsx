import type { Metadata } from "next";
import Link from "next/link";
import AlgPlayer from "@/components/AlgPlayer";
import Alg from "@/components/Alg";
import Step from "@/components/Step";
import Rainbow from "@/components/Rainbow";
import { Pattern } from "@/components/CubeView";
import { ALGS } from "@/lib/algorithms";

export const metadata: Metadata = { title: "Solve the 2×2 Pocket Cube" };

export default function TwoByTwo() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">🟦 Beginner method · 3 steps</span>
        <h1>
          <Rainbow text="Solve the 2×2 in 3 steps" />
        </h1>
        <p className="lede">
          The 2×2 is a 3×3 with only the corners. That makes it the perfect first puzzle: the three algorithms you learn here
          come back on the 3×3.
        </p>
        <div className="meta-row">
          <span>⏱ 30–60 minutes to learn</span>
          <span>🧠 3 algorithms</span>
          <span>
            📏 Know the <Link href="/notation">notation</Link>
          </span>
        </div>
      </header>

      <div className="callout blue">
        <span className="callout-icon" aria-hidden>💡</span>
        <p>
          <strong>No centres!</strong> On a 3×3 the centres tell you where each colour goes. A 2×2 has none, so you match
          pieces <em>to each other</em> instead. Remember the opposites: white–yellow, blue–green, red–orange.
        </p>
      </div>

      <Step
        id="step-1"
        num={1}
        color="var(--blue)"
        title="Solve the white layer"
        goal="a white face on the bottom, with each side's two bottom stickers matching."
        aside={<AlgPlayer name="R U R' U' × 3" size={2} alg={ALGS.cornerInsertX3} mask="firstLayer" />}
      >
        <ol>
          <li>Pick any white corner and hold it at the bottom with white facing down. That&rsquo;s your anchor.</li>
          <li>
            Hold the cube so the empty spot next to it is at the <strong>front-right, bottom</strong>.
          </li>
          <li>
            Find the corner that belongs there: it has white, plus a colour matching the anchor&rsquo;s neighbouring side.
            Turn the top until it&rsquo;s directly above the empty spot.
          </li>
          <li>
            Repeat until it drops in correctly (1, 3 or 5 times):
            <br />
            <Alg big>{ALGS.sexy}</Alg>
          </li>
          <li>Turn the whole cube to put the next empty spot at the front-right, and keep going.</li>
        </ol>
        <p>
          <strong>Tip:</strong> if a corner is in the bottom layer but wrong, hold it at the front-right and do{" "}
          <Alg>{ALGS.sexy}</Alg> once to pop it out.
        </p>
      </Step>

      <Step
        id="step-2"
        num={2}
        color="var(--yellow)"
        title="Make the top yellow"
        goal="all four yellow stickers facing up. (The sides can be mixed.)"
        aside={
          <>
            <div className="figures">
              <Pattern n={2} u="XXYX" b="YX" r="YX" f="XY" caption="The fish (top view)" />
            </div>
            <AlgPlayer name="Sune" size={2} alg={ALGS.sune} mask="llYellow" view="both" />
          </>
        }
      >
        <p>
          Keep the white layer on the bottom, then use the <strong>Sune</strong>:
        </p>
        <Alg big>{ALGS.sune}</Alg>
        <p>Before each Sune, count the corners with yellow facing up:</p>
        <ul>
          <li>
            <strong>One:</strong> put it at the <em>front-left</em> (the fish 🐟).
          </li>
          <li>
            <strong>None:</strong> turn the top until the front-left corner&rsquo;s yellow faces <em>left</em>.
          </li>
          <li>
            <strong>Two:</strong> turn the top until the front-left corner&rsquo;s yellow faces <em>front</em>.
          </li>
        </ul>
        <p>Repeat until the top is fully yellow — at most three times.</p>
      </Step>

      <Step
        id="step-3"
        num={3}
        color="var(--green)"
        title="Put the top corners in place"
        goal="a solved cube! 🎉"
        aside={<AlgPlayer name="Headlights at the back" size={2} alg={ALGS.aPerm} view="both" />}
      >
        <p>
          Look around the top layer for <strong>headlights 🚗</strong> — two corners on one side showing the same colour.
        </p>
        <ol>
          <li>
            Turn the whole cube so the headlights are at the <strong>back</strong>.
          </li>
          <li>
            Do:
            <br />
            <Alg big>{ALGS.aPerm}</Alg>
          </li>
          <li>
            Turn the top until it lines up with the bottom. If it won&rsquo;t line up, put headlights at the back and do the
            algorithm once more.
          </li>
        </ol>
        <p>
          <strong>No headlights?</strong> Do the algorithm once from any side, then you&rsquo;ll have them.
        </p>
      </Step>

      <section className="next-steps">
        <h2>Done! Want to go faster?</h2>
        <p>
          Speedcubers solve the 2×2 in a couple of seconds with methods like <strong>Ortega</strong> (solve a face, then
          orient and permute in two algorithms) and <strong>CLL</strong> (finish the last layer in one algorithm).
        </p>
        <p>
          Ready for more? The <Link href="/3x3">3×3 guide</Link> reuses all three algorithms from this page.
        </p>
      </section>
    </div>
  );
}
