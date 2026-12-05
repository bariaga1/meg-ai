/**
 * Splits a heading into words that go from faint to full ink, one after
 * another, as the heading scrolls up the screen. The words stay plain text,
 * so screen readers and copy-paste see the sentence as written.
 */
export function RevealWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span className="reveal-words">
      {words.map((word, i) => (
        <span key={i}>
          <span className="reveal-words__w" style={{ ["--i" as string]: i }}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
