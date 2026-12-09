import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import DemoNotice from "./DemoNotice.jsx";
import "../styles/footer.css";

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <span className="footer__brand">{t.common.agencyName}</span>
            <p>{f.about}</p>
          </div>

          <div className="footer__col">
            <h3>{f.linksTitle}</h3>
            <ul>
              <li><Link to="/listings">{t.nav.listings}</Link></li>
              <li><Link to="/planner">{t.nav.planner}</Link></li>
              <li><Link to="/about">{t.nav.about}</Link></li>
              <li><Link to="/contact">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.contactTitle}</h3>
            <ul>
              <li><span>{site.address}</span></li>
              <li><a href={site.phoneHref} dir="ltr">{site.phone}</a></li>
              <li><a href={"mailto:" + site.email}>{site.email}</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h3>{f.hoursTitle}</h3>
            <ul>
              {t.contact.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <strong dir="auto">{h.time}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} {t.common.agencyName}. {f.rights}</span>
          <span>{f.credit.replace("{name}", site.name)}</span>
        </div>
      </div>
      <DemoNotice />
    </footer>
  );
}
