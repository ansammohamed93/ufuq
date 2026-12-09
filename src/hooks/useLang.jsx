import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content as ar } from "../content/ar/index.js";
import { content as en } from "../content/en/index.js";

const LangContext = createContext(null);
const STORE_KEY = "ufuq:lang";

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "ar";
    return window.localStorage.getItem(STORE_KEY) || "ar";
  });

  // A detail page sets its own title; null means the site's base title.
  const [pageTitle, setPageTitle] = useState(null);

  useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = pageTitle || (lang === "ar" ? ar : en).meta.title;
    window.localStorage.setItem(STORE_KEY, lang);
  }, [lang, pageTitle]);

  const value = useMemo(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      isAr: lang === "ar",
      t: lang === "ar" ? ar : en,
      pageTitle,
      setPageTitle,
      toggle: () => setLang((l) => (l === "ar" ? "en" : "ar")),
    }),
    [lang, pageTitle]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
