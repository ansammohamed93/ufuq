import { useEffect, useState } from "react";
import { units as bundled } from "../data/units.js";

// Starts from the copy that ships with the app, then swaps in the JSON if it
// arrives. The page never waits on the network and never renders empty.
export function useUnits() {
  const [units, setUnits] = useState(bundled);
  const [source, setSource] = useState("bundled");

  useEffect(() => {
    const ctrl = new AbortController();
    const stop = setTimeout(() => ctrl.abort(), 6000);
    let alive = true;

    fetch(`${import.meta.env.BASE_URL}data/units.json`, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("bad status"))))
      .then((data) => {
        if (!alive || !Array.isArray(data) || data.length < 5) return;
        setUnits(data);
        setSource("live");
      })
      .catch(() => {})
      .finally(() => clearTimeout(stop));

    return () => {
      alive = false;
      clearTimeout(stop);
      ctrl.abort();
    };
  }, []);

  return { units, source };
}
