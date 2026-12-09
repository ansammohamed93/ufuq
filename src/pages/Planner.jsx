import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import BudgetPlanner from "../components/BudgetPlanner.jsx";
import "../styles/pages.css";

export default function Planner() {
  const { t } = useLang();
  usePageTitle(t.planner.title);
  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{t.planner.eyebrow}</span>
          <h1>{t.planner.title}</h1>
          <p>{t.planner.subtitle}</p>
        </header>
        <BudgetPlanner />
        <p className="math-note">{t.planner.mathNote}</p>
      </div>
    </section>
  );
}
