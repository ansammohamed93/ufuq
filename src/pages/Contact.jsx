import Photo from "../components/Photo.jsx";
import Contacts from "../components/Contacts.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import { site } from "../content/site.js";
import "../styles/pages.css";

export default function Contact() {
  const { t } = useLang();
  usePageTitle(t.pages.contact.title);

  return (
    <div className="container">
      <header className="page-head">
        <h1 className="page-head__title">{t.pages.contact.title}</h1>
        <p className="lead">{t.pages.contact.lead}</p>
      </header>

      <Reveal className="contact-grid">
        <div style={{ display: "grid", gap: 26 }}>
          <div className="contact-block">
            <p className="contact-block__label">{t.contact.hoursTitle}</p>
            {t.contact.hours.map((h) => (
              <p className="contact-block__value" key={h.days}>{h.days} · {h.time}</p>
            ))}
          </div>
          <div className="contact-block">
            <p className="contact-block__label">{t.common.city}</p>
            <a className="btn btn--text" href={`https://maps.google.com/?q=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noreferrer" style={{ justifySelf: "start" }}>
              {t.pages.contact.map}
            </a>
          </div>
          <div className="contact-block">
            <p className="contact-block__label">{t.nav.contact}</p>
            <Contacts />
          </div>
        </div>
        <Photo name="keys.jpg" />
      </Reveal>
    </div>
  );
}
