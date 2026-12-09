import { useEffect } from "react";
import { useLang } from "./useLang.jsx";

// A page can claim the document title; the provider restores the base title when
// the page leaves, so the next route starts clean. Passing null keeps the base.
export function usePageTitle(title) {
  const { setPageTitle } = useLang();
  useEffect(() => {
    setPageTitle(title || null);
    return () => setPageTitle(null);
  }, [title, setPageTitle]);
}
