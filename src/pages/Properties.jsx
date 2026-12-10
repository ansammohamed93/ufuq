import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Price from "../components/Price.jsx";
import "../styles/pages.css";

export default function Properties() {
  const { t, isAr } = useLang();
  const p = t.properties;

  return (
    <div className="container page">
      <div className="pagehead">
        <p className="eyebrow">{p.eyebrow}</p>
        <h1>{p.title}</h1>
        <p>{p.subtitle}</p>
      </div>

      <div style={{ marginBlockStart: "clamp(18px, 2.6vw, 30px)" }}>
        {p.items.map((u, i) => (
          <Link key={u.id} className="prow" to={"/properties/" + u.id}>
            <span className="prow__idx">{String(i + 1).padStart(2, "0")}</span>
            <span className="prow__name">
              {u.title}
              <small>
                {u.district} · {u.type}
              </small>
            </span>
            <span className="prow__meta prow__meta--dur">
              {u.area} {p.areaUnit}
            </span>
            <span className="prow__meta">
              <Price value={u.price} currency={t.common.currency} />
            </span>
            <span className="prow__go" aria-hidden="true">
              {isAr ? "←" : "→"}
            </span>
          </Link>
        ))}
      </div>

      <p style={{ marginBlockStart: 16, fontSize: "0.78rem", color: "var(--ink-faint)" }}>{p.note}</p>
    </div>
  );
}
