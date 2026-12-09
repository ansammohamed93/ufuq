import { useLang } from "../hooks/useLang.jsx";
import Contacts from "../components/Contacts.jsx";
import "../styles/pages.css";

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;

  return (
    <div className="container page">
      <div className="pagehead">
        <p className="eyebrow">{c.eyebrow}</p>
        <h1>{c.title}</h1>
        <p>{t.common.city}</p>
      </div>

      <div className="contact__grid">
        <section className="contact__block">
          <h2>{c.hoursTitle}</h2>
          <dl className="hours">
            {c.hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="contact__block">
          <h2>{c.whatsappTitle}</h2>
          <p>{c.whatsappText}</p>
          <div className="contact__actions">
            <Contacts />
          </div>
        </section>
      </div>
    </div>
  );
}
