import { useEffect } from "react";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/chrome.css";

export default function WhatsAppFloat() {
  const { t } = useLang();

  useEffect(() => {
    const sync = () => {
      document.body.classList.toggle("wa-float-off", window.scrollY < window.innerHeight * 0.55);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      document.body.classList.remove("wa-float-off");
    };
  }, []);

  return (
    <a
      className="wa-float"
      href={t.site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsapp}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.1-1.1l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3 4c-.3 0-.7.1-1 .4-.4.4-.9 1-.9 1.9s.7 1.9 1 2.3c.4.4 1.6 2 3.9 2.8 1.9.7 2.3.6 2.7.6.4 0 1.3-.5 1.5-1.1.2-.6.2-1 .1-1.1l-1.5-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.1-.2.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.6-1.5c-.2-.4-.4-.4-.5-.4H9Z" />
      </svg>
    </a>
  );
}
