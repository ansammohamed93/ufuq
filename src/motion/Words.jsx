// Splits a heading into words and lifts each one in, in order.
export default function Words({ text, className = "", as: Tag = "span", step = 60, start = 0 }) {
  const words = String(text).split(" ");
  return (
    <Tag className={`words ${className}`.trim()}>
      {words.map((word, i) => (
        <span className="words__mask" key={`${word}-${i}`}>
          <span className="words__word" style={{ "--step": `${start + i * step}ms` }}>
            {word}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
