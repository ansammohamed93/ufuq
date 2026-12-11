import { Link } from "react-router-dom";
import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";
import DemoNotice from "./DemoNotice.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__name">{t.common.brand}</p>
            <p className="footer__suffix">{t.common.suffix}</p>
            <p className="footer__about">{t.footer.about}</p>
            <p className="footer__suffix" style={{ marginBlockStart: 16 }}>{t.common.city}</p>
          </div>

          <div>
            <p className="footer__title">{t.contact.hoursTitle}</p>
            <div className="footer__hours">
              {t.contact.hours.map((h) => (
                <div key={h.days}>
                  <span>{h.days}</span>
                  <span>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="footer__title">{t.nav.contact}</p>
            <Contacts />
            <p className="footer__suffix" style={{ marginBlockStart: 18 }}>
              <Link to="/properties">{t.rail.all}</Link>
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {t.common.brand}. {t.footer.rights}</span>
        </div>
      </div>
      <DemoNotice />
    </footer>
  );
}
