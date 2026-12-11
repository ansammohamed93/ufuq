import { useSearchParams } from "react-router-dom";
import UnitCard from "../components/UnitCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { useUnits } from "../hooks/useUnits.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import "../styles/pages.css";

const FILTERS = ["all", "flat", "villa", "chalet"];

export default function Properties() {
  const { units } = useUnits();
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const active = params.get("type") || "all";
  usePageTitle(t.pages.properties.title);

  const shown = active === "all" ? units : units.filter((u) => u.type === active);
  const label = (key) => (key === "all" ? t.pages.properties.all : t.areas.items.find((i) => i.key === key)?.name || key);

  return (
    <div className="container">
      <header className="page-head">
        <h1 className="page-head__title">{t.pages.properties.title}</h1>
        <p className="lead">{t.pages.properties.lead}</p>
      </header>

      <div className="filters">
        {FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            className={`chip ${active === key ? "is-on" : ""}`.trim()}
            onClick={() => (key === "all" ? setParams({}) : setParams({ type: key }))}
          >
            {label(key)}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="lead" style={{ paddingBlock: 40 }}>{t.pages.properties.empty}</p>
      ) : (
        <div className="grid">
          {shown.map((unit, i) => (
            <Reveal key={unit.id} delay={(i % 3) * 70}>
              <UnitCard unit={unit} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
