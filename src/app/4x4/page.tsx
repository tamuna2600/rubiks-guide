import type { Metadata } from "next";
import Link from "next/link";
import AlgPlayer from "@/components/AlgPlayer";
import Alg from "@/components/Alg";
import Step from "@/components/Step";
import Rainbow from "@/components/Rainbow";
import { Cube } from "@/components/CubeView";
import { ALGS } from "@/lib/algorithms";

export const metadata: Metadata = { title: "Solve the 4×4 and bigger cubes" };

export default function FourByFour() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">🟩 Reduction method</span>
        <h1>
          <Rainbow text="Solve the 4×4 (and 5×5, 6×6…)" />
        </h1>
        <p className="lede">
          Big cubes look scary, but the trick is simple: <strong>turn it into a 3×3</strong>. Group the centre pieces into
          solid blocks, pair up the edges, then solve it exactly like a <Link href="/3x3">3×3</Link>.
        </p>
        <div className="meta-row">
          <span>⏱ A few sessions to learn</span>
          <span>✅ Solve a 3×3 first</span>
          <span>
            📏 Uses wide moves (<Link href="/notation">notation</Link>)
          </span>
        </div>
      </header>

      <div className="figures wide">
        <Cube size={4} scheme="white" mask="centers" caption="1. Centres" />
        <Cube size={4} scheme="white" caption="2. Paired edges" />
        <Cube size={3} scheme="white" caption="3. Now it's a 3×3!" />
      </div>

      <Step
        id="step-1"
        num={1}
        color="var(--blue)"
        title="Solve the centres"
        goal="each face has a solid 2×2 block of one colour in the middle."
        aside={<Cube size={4} scheme="white" mask="centers" caption="Every centre block solved" />}
      >
        <p>This is done by feel. The basic idea: build a 1×2 bar, build a second bar, then join them.</p>
        <ol>
          <li>
            <strong>White centre first.</strong> Make a bar of two white centre pieces, then a second bar, and slide them
            together with wide moves like <Alg>Rw</Alg> or <Alg>Rw&apos;</Alg>.
          </li>
          <li>
            <strong>Yellow centre next,</strong> on the face opposite white. Undo every wide move right after using it so you
            don&rsquo;t break the white block.
          </li>
          <li>
            <strong>The last four.</strong> Big cubes have no fixed centres, so put them in the right order. With white on
            top, going clockwise: <strong>green → orange → blue → red</strong>.
          </li>
        </ol>
        <div className="callout pink">
          <span className="callout-icon" aria-hidden>⭐</span>
          <p>
            <strong>Golden rule:</strong> after a wide move breaks a centre you&rsquo;ve finished, turn an outer face to move
            your new piece out of the way, then undo the wide move.
          </p>
        </div>
      </Step>

      <Step
        id="step-2"
        num={2}
        color="var(--orange)"
        title="Pair the edges"
        goal="the two edge pieces of each colour pair joined, without breaking the centres."
        aside={
          <>
            <AlgPlayer name="Pairing an edge" size={4} alg={ALGS.pairEdge} />
            <AlgPlayer name="Last two edges" size={4} alg={ALGS.lastTwoEdges} />
          </>
        }
      >
        <ol>
          <li>
            Find two edge pieces with the same colours. Put one on the <strong>front-right</strong> edge (top half) and the
            other on the <strong>front-left</strong> edge (bottom half), so that turning the bottom two layers would line
            them up.
          </li>
          <li>
            Do <Alg>Dw</Alg> — the pair joins up on the right.
          </li>
          <li>
            Do <Alg>R U R&apos;</Alg> to store the finished pair in the top layer. This swaps down the edge from the{" "}
            <strong>top-back</strong>, so make sure that one isn&rsquo;t a finished pair.
          </li>
          <li>
            Do <Alg>Dw&apos;</Alg> to put the centres back.
          </li>
        </ol>
        <Alg big>{ALGS.pairEdge}</Alg>
        <p>
          Keep finished pairs in the top and bottom layers, away from the four upright edges, so <Alg>Dw</Alg> can&rsquo;t
          split them.
        </p>
        <h3>The last two edges</h3>
        <p>
          When only two edges are left, put them at the front-left and front-right so that the two top halves match each
          other and the two bottom halves match each other. Then:
        </p>
        <Alg big>{ALGS.lastTwoEdges}</Alg>
      </Step>

      <Step
        id="step-3"
        num={3}
        color="var(--green)"
        title="Solve it like a 3×3"
        goal="a solved cube — with two possible surprises."
        aside={
          <>
            <AlgPlayer name="OLL parity" size={4} alg={ALGS.ollParity} view="both" />
            <AlgPlayer name="PLL parity" size={4} alg={ALGS.pllParity} view="both" />
          </>
        }
      >
        <p>
          Treat each 2×2 centre block as a centre and each edge pair as one edge, and follow the{" "}
          <Link href="/3x3">3×3 steps</Link> using only outer-face turns. Usually it just works. But because you grouped the
          pieces by hand, two situations can show up that are impossible on a real 3×3. They&rsquo;re called{" "}
          <strong>parity</strong>.
        </p>

        <h3>OLL parity — a single flipped edge</h3>
        <p>
          In the yellow-cross step you see an odd number of yellow edges (1 or 3) — a shape that never happens on a 3×3. Hold
          the cube with a wrong edge at the <strong>front</strong> (yellow facing you) and do:
        </p>
        <Alg big>{ALGS.ollParity}</Alg>
        <p>It flips that edge pair. It also shuffles some other top pieces — that&rsquo;s fine, carry on with the 3×3 steps.</p>

        <h3>PLL parity — two edges swapped</h3>
        <p>
          In the last step, the edges can&rsquo;t be fixed with the 3×3 algorithms (for example, just two edges swapped). If
          two <em>opposite</em> edges are swapped, hold them at the front and back; otherwise hold the cube any way. Then do:
        </p>
        <Alg big>{ALGS.pllParity}</Alg>
        <p>
          Here <Alg>2R2</Alg> turns only the inner slice next to the right face. Afterwards, turn the top layer to line it
          up, and finish with step 7 of the 3×3.
        </p>
      </Step>

      <Step id="bigger" num="5+" color="var(--red)" title="5×5, 6×6, 7×7 and beyond">
        <p>Every big cube uses the same three ideas:</p>
        <ol>
          <li>
            <strong>Centres:</strong> build each centre as rows, then join the rows. On odd cubes (5×5, 7×7) the very middle
            piece is fixed like on a 3×3, so the colour order takes care of itself.
          </li>
          <li>
            <strong>Edges:</strong> pair up all the pieces of each edge — three per edge on a 5×5. The same &ldquo;slice,
            store, slice back&rdquo; idea from the 4×4 works.
          </li>
          <li>
            <strong>3×3 stage:</strong> solve as a 3×3. <strong>Even</strong> cubes (4×4, 6×6) can have OLL and PLL parity just
            like the 4×4. <strong>Odd</strong> cubes can&rsquo;t — but the last two edges can need a special fix while pairing.
          </li>
        </ol>
        <div className="figures wide">
          <Cube size={5} scheme="white" caption="5×5" />
          <Cube size={6} scheme="white" caption="6×6" />
          <Cube size={7} scheme="white" caption="7×7" />
        </div>
      </Step>
    </div>
  );
}
