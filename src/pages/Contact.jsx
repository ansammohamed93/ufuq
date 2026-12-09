import { useMemo, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { site } from "../content/site.js";
import { units } from "../content/units.js";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Icon from "../components/Icons.jsx";
import "../styles/pages.css";

const PHONE = /^01[0-9]{9}$/;

const todayValue = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
};

export default function Contact() {
  const { t, isAr } = useLang();
  usePageTitle(t.contact.title);
  const c = t.contact;
  const f = t.inquiry.form;
  const [form, setForm] = useState({ name: "", phone: "", unit: "", date: "", time: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const unitLabel = (u) => (isAr ? u.titleAr : u.titleEn) + " · " + u.ref;

  const summary = useMemo(() => {
    const chosen = units.find((u) => u.slug === form.unit);
    const lines = [
      f.whatsappIntro,
      f.summaryName + ": " + form.name,
      f.summaryPhone + ": " + form.phone,
      f.summaryUnit + ": " + (chosen ? unitLabel(chosen) : f.unitAny),
      f.summaryDate + ": " + form.date,
      f.summaryTime + ": " + form.time,
    ];
    if (form.notes.trim()) lines.push(f.summaryNotes + ": " + form.notes.trim());
    return lines.join("\n");
  }, [form, f, isAr]);

  const set = (key, value) => {
    setForm((s) => ({ ...s, [key]: value }));
    setErrors((e) => ({ ...e, [key]: null }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 3) next.name = form.name.trim() ? f.nameShort : f.required;
    if (!PHONE.test(form.phone.trim())) next.phone = form.phone.trim() ? f.phoneInvalid : f.required;
    if (!form.date) next.date = f.required;
    else if (form.date < todayValue()) next.date = f.datePast;
    if (!form.time) next.time = f.required;
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

  return (
    <section className="page">
      <div className="container">
        <header className="page__head">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
        </header>

        <div className="contact-grid">
          <div className="contact-cards">
            <article className="contact-card">
              <span className="contact-card__icon"><Icon name="building" size={20} /></span>
              <h3>{c.addressTitle}</h3>
              <p>{site.address}</p>
              <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(site.mapQuery)} target="_blank" rel="noopener noreferrer">
                {c.mapCta}
              </a>
            </article>
            <article className="contact-card">
              <span className="contact-card__icon"><Icon name="key" size={20} /></span>
              <h3>{c.phoneTitle}</h3>
              <p><a href={site.phoneHref} dir="ltr">{site.phone}</a></p>
              <a href={"https://wa.me/" + site.whatsapp} target="_blank" rel="noopener noreferrer">{c.whatsappTitle}</a>
            </article>
            <article className="contact-card">
              <span className="contact-card__icon"><Icon name="doc" size={20} /></span>
              <h3>{c.emailTitle}</h3>
              <p><a href={"mailto:" + site.email}>{site.email}</a></p>
            </article>
            <article className="contact-card">
              <span className="contact-card__icon"><Icon name="check" size={20} /></span>
              <h3>{c.hoursTitle}</h3>
              <ul className="contact-hours">
                {c.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <strong dir="auto">{h.time}</strong>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="inquiry">
            <h2>{t.inquiry.title}</h2>
            <p className="inquiry__sub">{t.inquiry.subtitle}</p>

            {sent ? (
              <div className="inquiry__done" role="status">
                <h3>{f.successTitle}</h3>
                <p>{f.successText}</p>
                <a
                  className="btn btn--primary"
                  href={"https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {f.successWhatsapp}
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => { setSent(false); setForm({ name: "", phone: "", unit: "", date: "", time: "", notes: "" }); }}>
                  {f.successReset}
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <label className="field">
                  <span>{f.name}</span>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder={f.namePlaceholder} aria-invalid={!!errors.name} />
                  {errors.name && <small className="field__error">{errors.name}</small>}
                </label>

                <label className="field">
                  <span>{f.phone}</span>
                  <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder={f.phonePlaceholder} inputMode="tel" dir="ltr" aria-invalid={!!errors.phone} />
                  {errors.phone && <small className="field__error">{errors.phone}</small>}
                </label>

                <label className="field">
                  <span>{f.unit}</span>
                  <select value={form.unit} onChange={(e) => set("unit", e.target.value)}>
                    <option value="">{f.unitAny}</option>
                    {units.map((u) => (
                      <option key={u.slug} value={u.slug}>{unitLabel(u)}</option>
                    ))}
                  </select>
                </label>

                <div className="field-row">
                  <label className="field">
                    <span>{f.date}</span>
                    <input type="date" value={form.date} min={todayValue()} onChange={(e) => set("date", e.target.value)} aria-invalid={!!errors.date} />
                    {errors.date && <small className="field__error">{errors.date}</small>}
                  </label>
                  <label className="field">
                    <span>{f.time}</span>
                    <select value={form.time} onChange={(e) => set("time", e.target.value)} aria-invalid={!!errors.time}>
                      <option value="">{f.timePlaceholder}</option>
                      {f.times.map((x) => <option key={x} value={x}>{x}</option>)}
                    </select>
                    {errors.time && <small className="field__error">{errors.time}</small>}
                  </label>
                </div>

                <label className="field">
                  <span>{f.notes}</span>
                  <textarea rows="3" value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder={f.notesPlaceholder} />
                </label>

                <button type="submit" className="btn btn--primary form__submit">{f.submit}</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
