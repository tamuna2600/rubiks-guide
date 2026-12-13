/** Colours each word in cube colours. */
export default function Rainbow({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="rainbow">
      {words.map((w, i) => (
        <span key={i}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
