import { useLang } from "../hooks/useLang.jsx";

export default function Contacts({ tone }) {
  const { t } = useLang();
  const site = t.site;
  return (
    <div className={tone === "light" ? "contacts contacts--onplum" : "contacts"}>
      <a
        className="contacts__btn"
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsapp}
        title={t.common.whatsapp}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.1-1.1l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3 4c-.3 0-.7.1-1 .4-.4.4-.9 1-.9 1.9s.7 1.9 1 2.3c.4.4 1.6 2 3.9 2.8 1.9.7 2.3.6 2.7.6.4 0 1.3-.5 1.5-1.1.2-.6.2-1 .1-1.1l-1.5-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.2.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.6-1.5c-.2-.4-.4-.4-.5-.4H9Z" />
        </svg>
      </a>
      <a className="contacts__btn" href={site.phoneHref} aria-label={t.common.call} title={t.common.call}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.6 3.5h2.6l1.4 3.6-2 1.3a11 11 0 0 0 5 5l1.3-2 3.6 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
        </svg>
      </a>
      <a className="contacts__btn" href={"mailto:" + site.email} aria-label={site.email} title={site.email}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="1.4" />
          <path d="m3.8 6.6 8.2 6 8.2-6" />
        </svg>
      </a>
    </div>
  );
}
