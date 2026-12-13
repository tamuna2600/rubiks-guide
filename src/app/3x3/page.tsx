import type { Metadata } from "next";
import Link from "next/link";
import AlgPlayer from "@/components/AlgPlayer";
import Alg from "@/components/Alg";
import Step from "@/components/Step";
import Rainbow from "@/components/Rainbow";
import { Cube, Pattern } from "@/components/CubeView";
import { ALGS } from "@/lib/algorithms";

export const metadata: Metadata = { title: "Solve the 3×3 Rubik's Cube" };

const STEPS = [
  { name: "White cross", color: "var(--white)" },
  { name: "White corners", color: "var(--blue)" },
  { name: "Middle layer", color: "var(--orange)" },
  { name: "Yellow cross", color: "var(--yellow)" },
  { name: "Yellow face", color: "var(--yellow)" },
  { name: "Yellow corners", color: "var(--green)" },
  { name: "Yellow edges", color: "var(--red)" },
];

const s = (i: number) => ({ id: `step-${i}`, num: i, color: STEPS[i - 1].color, title: "" });

export default function ThreeByThree() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">🟨 Beginner method · layer by layer</span>
        <h1>
          <Rainbow text="Solve the 3×3 in 7 steps" />
        </h1>
        <p className="lede">
          Solve the bottom layer, then the middle, then the top. Each step needs just one or two short algorithms — press{" "}
          <strong>Play</strong> on any of them to watch it happen.
        </p>
        <div className="meta-row">
          <span>⏱ 1–2 hours to learn</span>
          <span>🧠 7 algorithms</span>
          <span>
            📏 Know the <Link href="/notation">notation</Link>
          </span>
        </div>
        <ol className="toc">
          {STEPS.map((st, i) => (
            <li key={st.name}>
              <a href={`#step-${i + 1}`} style={{ ["--c" as string]: st.color }}>
                <b>{i + 1}</b>
                {st.name}
              </a>
            </li>
          ))}
        </ol>
      </header>

      <div className="callout">
        <span className="callout-icon" aria-hidden>📍</span>
        <p>
          <strong>Centres never move.</strong> The middle sticker of each face tells you that face&rsquo;s colour. White is
          opposite yellow, blue opposite green, red opposite orange. A piece is &ldquo;solved&rdquo; when its stickers match
          the centres around it.
        </p>
      </div>

      <Step
        {...s(1)}
        title="The white cross"
        goal="a white plus sign whose side colours match the side centres."
        aside={
          <div className="figures">
            <Pattern n={3} u="XWXWYWXWX" caption="The daisy (top view)" />
            <Cube scheme="white" mask="topCross" caption="The finished cross, side colours matching" />
          </div>
        }
      >
        <p>
          This step is done by feel — no algorithm. The easiest way for beginners is the <strong>daisy</strong> 🌼:
        </p>
        <ol>
          <li>
            Hold the cube with <strong>yellow on top</strong>. Bring the four white edge pieces up around the yellow centre,
            white side facing up. It looks like a flower with a yellow middle and white petals.
          </li>
          <li>
            Turn the top <Alg>U</Alg> until one petal&rsquo;s <em>side</em> colour matches the centre below it.
          </li>
          <li>
            Turn that face twice (for example <Alg>F2</Alg>). The white edge flips down to the bottom, now matching.
          </li>
          <li>Repeat for the other three petals. Flip the cube over: you have a white cross!</li>
        </ol>
        <p>
          <strong>Getting a petal up:</strong> if a white edge is in the bottom layer, turn its face twice to bring it to the
          top. If it&rsquo;s in the middle layer, one turn of a side face lifts it up. Turn <Alg>U</Alg> first if that would
          knock off a petal you&rsquo;ve already placed.
        </p>
      </Step>

      <Step
        {...s(2)}
        title="The white corners"
        goal="the whole white face, with the first layer's sides matching."
        aside={<AlgPlayer name="Insert a corner (× 3)" alg={ALGS.cornerInsertX3} mask="firstLayer" />}
      >
        <p>
          Hold the cube with the <strong>white cross on the bottom</strong> from now on.
        </p>
        <ol>
          <li>
            Find a corner in the top layer with white on it. Its other two colours tell you where it goes — between those two
            centres.
          </li>
          <li>Turn the top until the corner sits directly above its spot.</li>
          <li>Turn the whole cube so that spot is at the front-right, bottom.</li>
          <li>
            Repeat this until the corner drops in correctly — it takes 1, 3 or 5 times:
            <br />
            <Alg big>{ALGS.sexy}</Alg>
          </li>
        </ol>
        <p>
          <strong>Stuck corner?</strong> If a white corner is in the bottom layer but in the wrong spot (or twisted), hold it
          at the front-right and do <Alg>{ALGS.sexy}</Alg> once. It pops up to the top so you can place it properly.
        </p>
      </Step>

      <Step
        {...s(3)}
        title="The middle layer"
        goal="the bottom two layers completely solved."
        aside={
          <>
            <AlgPlayer name="Edge goes right" alg={ALGS.middleRight} mask="f2l" />
            <AlgPlayer name="Edge goes left" alg={ALGS.middleLeft} mask="f2l" />
          </>
        }
      >
        <ol>
          <li>
            Look for an edge in the top layer that has <strong>no yellow</strong> on it.
          </li>
          <li>
            Turn the top until that edge&rsquo;s front colour matches the front centre — it makes an upside-down
            &ldquo;T&rdquo;.
          </li>
          <li>
            Look at its top colour. If it matches the <strong>right</strong> centre, the edge goes right:
            <br />
            <Alg big>{ALGS.middleRight}</Alg>
          </li>
          <li>
            If it matches the <strong>left</strong> centre, it goes left:
            <br />
            <Alg big>{ALGS.middleLeft}</Alg>
          </li>
        </ol>
        <p>
          <strong>Edge stuck in the middle layer the wrong way?</strong> Hold it at the front-right and do the &ldquo;goes
          right&rdquo; algorithm with any yellow edge. That pops it up into the top layer.
        </p>
      </Step>

      <Step
        {...s(4)}
        title="The yellow cross"
        goal="a yellow plus sign on top. (The sides don't need to match yet.)"
        aside={<AlgPlayer name="Line → cross" alg={ALGS.yellowCross} mask="llEdgesYellow" view="top" />}
      >
        <p>Ignore the corners. Look only at the yellow edges on top — you&rsquo;ll see one of these shapes:</p>
        <div className="figures">
          <Pattern n={3} u="XXXXYXXXX" caption="Dot" />
          <Pattern n={3} u="XYXYYXXXX" caption="L-shape" />
          <Pattern n={3} u="XXXYYYXXX" caption="Line" />
          <Pattern n={3} u="XYXYYYXYX" caption="Cross ✓" />
        </div>
        <p>Use this algorithm:</p>
        <Alg big>{ALGS.yellowCross}</Alg>
        <ul>
          <li>
            <strong>Line:</strong> hold it horizontally (left to right), do the algorithm once → cross.
          </li>
          <li>
            <strong>L-shape:</strong> hold it at the back-left (like the picture) → the algorithm gives a line → do it again.
          </li>
          <li>
            <strong>Dot:</strong> do the algorithm once to get an L, then carry on as above.
          </li>
        </ul>
      </Step>

      <Step
        {...s(5)}
        title="The yellow face"
        goal="the whole top face yellow."
        aside={
          <>
            <div className="figures">
              <Pattern n={3} u="XYXYYYYYX" b="YXX" r="YXX" f="XXY" caption="The fish: one yellow corner, front-left" />
            </div>
            <AlgPlayer name="Sune" alg={ALGS.sune} mask="llYellow" view="both" />
          </>
        }
      >
        <p>
          One algorithm does it all. It&rsquo;s called the <strong>Sune</strong>:
        </p>
        <Alg big>{ALGS.sune}</Alg>
        <p>Count the corners that already have yellow facing up, then hold the cube like this before each Sune:</p>
        <ul>
          <li>
            <strong>One yellow corner</strong> (looks like a fish 🐟): put that corner at the <em>front-left</em>.
          </li>
          <li>
            <strong>No yellow corners:</strong> turn the top until the front-left corner has its yellow sticker facing{" "}
            <em>left</em>.
          </li>
          <li>
            <strong>Two yellow corners:</strong> turn the top until the front-left corner has its yellow sticker facing{" "}
            <em>front</em>.
          </li>
        </ul>
        <p>Repeat until the top is all yellow. It never takes more than three Sunes.</p>
      </Step>

      <Step
        {...s(6)}
        title="Position the yellow corners"
        goal="every top corner in its correct spot."
        aside={<AlgPlayer name="Headlights at the back" alg={ALGS.aPerm} view="both" />}
      >
        <p>
          Look at the sides of the top layer for <strong>&ldquo;headlights&rdquo; 🚗</strong>: two corners on the same side
          with the same colour.
        </p>
        <ol>
          <li>
            Turn the whole cube so the headlights are on the <strong>back</strong>. (They don&rsquo;t need to match the back
            centre.)
          </li>
          <li>Do this algorithm:</li>
        </ol>
        <Alg big>{ALGS.aPerm}</Alg>
        <p>
          Turn the top to check: if every side now has headlights, you&rsquo;re done. If not, put headlights at the back and
          do it once more — it never takes more than two.
        </p>
        <p>
          <strong>No headlights anywhere?</strong> Do the algorithm once from any side — headlights will appear. Finally, turn
          the top so the corners line up with the sides.
        </p>
      </Step>

      <Step
        {...s(7)}
        title="Position the yellow edges"
        goal="a solved cube! 🎉"
        aside={
          <>
            <AlgPlayer name="Front edge goes right" alg={ALGS.uPermA} view="both" />
            <AlgPlayer name="Front edge goes left" alg={ALGS.uPermB} view="both" />
          </>
        }
      >
        <p>
          Usually one side is already completely solved. Turn the whole cube so the <strong>solved side is at the back</strong>.
          Now look at the front edge — where does it need to go?
        </p>
        <ul>
          <li>
            Front edge belongs on the <strong>right</strong>:
            <br />
            <Alg big>{ALGS.uPermA}</Alg>
          </li>
          <li>
            Front edge belongs on the <strong>left</strong>:
            <br />
            <Alg big>{ALGS.uPermB}</Alg>
          </li>
        </ul>
        <p>
          <strong>No solved side?</strong> Do either algorithm once from any angle — then you&rsquo;ll have one.
        </p>
      </Step>

      <section className="next-steps">
        <h2>🎉 You solved it — what next?</h2>
        <p>Once you can solve it without looking anything up, here&rsquo;s how people get faster:</p>
        <ul>
          <li>
            <strong>Practice the cross</strong> on the bottom, so you can spot the next pieces without flipping the cube.
          </li>
          <li>
            <strong>Learn CFOP</strong>: pair each white corner with its middle edge and insert them together (F2L), then
            finish the last layer in 2 algorithm steps (OLL and PLL) instead of 4.
          </li>
          <li>
            <strong>Try bigger cubes.</strong> The <Link href="/4x4">4×4 guide</Link> reuses everything on this page.
          </li>
        </ul>
      </section>
    </div>
  );
}
