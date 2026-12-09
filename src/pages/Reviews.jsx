import { useLang } from "../hooks/useLang.jsx";
import "../styles/pages.css";

export default function Reviews() {
  const { t } = useLang();
  const r = t.reviews;

  return (
    <div className="container page">
      <div className="pagehead">
        <p className="eyebrow">{r.eyebrow}</p>
        <h1>{r.title}</h1>
        <p>{r.subtitle}</p>
        {r.ratingText ? <p className="rating">{r.ratingText}</p> : null}
      </div>

      <div className="reviews">
        {r.items.map((item) => (
          <article key={item.name} className="review">
            <blockquote>{item.quote}</blockquote>
            <p className="review__meta">
              <span>{item.name}</span>
              {item.tag ? <span className="review__tag">{item.tag}</span> : null}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
