// A band that runs on its own. The items are repeated once so the loop is seamless.
export default function Marquee({ items, className = "", speed = 40, reverse = false }) {
  const run = (
    <div className="marquee__run" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee__item" dir="auto" key={`${item}-${i}`}>
          {item}
          <i className="marquee__dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`.trim()} style={{ "--speed": `${speed}s` }}>
      <div className="marquee__track">
        {run}
        {run}
      </div>
      <span className="visually-hidden">{items.join(" · ")}</span>
    </div>
  );
}
