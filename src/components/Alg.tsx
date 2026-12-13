/** Which face a move turns, used to colour its key (R = red, U = yellow, …). */
export function faceOf(move: string): string {
  const letter = move.replace(/^\d/, "")[0] ?? "";
  if ("xyz".includes(letter)) return "rot";
  return letter.toUpperCase();
}

/** Inline algorithm, rendered as colourful move "keys". */
export default function Alg({ children, big = false }: { children: string; big?: boolean }) {
  const moves = children.trim().split(/\s+/);
  return (
    <span className={big ? "alg alg-big" : "alg"} aria-label={`Algorithm: ${children}`}>
      {moves.map((m, i) => (
        <kbd key={i} data-face={faceOf(m)}>
          {m}
        </kbd>
      ))}
    </span>
  );
}
