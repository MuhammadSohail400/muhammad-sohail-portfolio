/** Wraps each word so CSS can stagger a word-by-word reveal. Plain text order is unchanged for assistive tech. */
export default function SplitWords({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i, all) => (
        <span key={i}>
          <span className="hero-word" style={{ '--i': i } as React.CSSProperties}>{word}</span>
          {i < all.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}
