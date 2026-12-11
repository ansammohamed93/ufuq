import Photo from "../components/Photo.jsx";
import Contacts from "../components/Contacts.jsx";
import Reveal from "../components/Reveal.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";

export default function Viewing() {
  const { t } = useLang();
  return (
    <section className="viewing">
      <Photo name="keys.jpg" soft />
      <Reveal className="viewing__body">
        <p className="eyebrow">{t.viewing.eyebrow}</p>
        <h2 className="viewing__title">{t.viewing.title}</h2>
        <p className="viewing__text">{t.viewing.text}</p>
        <div className="viewing__hours">
          {t.contact.hours.map((h) => (
            <div key={h.days}>
              <span>{h.days}</span>
              <span>{h.time}</span>
            </div>
          ))}
        </div>
        <a className="btn btn--solid" href={site.whatsapp} target="_blank" rel="noreferrer">{t.viewing.cta}</a>
        <Contacts />
      </Reveal>
    </section>
  );
}
