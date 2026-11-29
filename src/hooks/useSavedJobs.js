import { useCallback, useEffect, useState } from "react";

const KEY = "workdirect.savedJobs";
const EVENT = "workdirect:saved-changed";

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

/**
 * Bookmarked job ids, kept in localStorage and shared across every
 * component that uses this hook (the navbar badge updates instantly).
 */
export default function useSavedJobs() {
  const [saved, setSaved] = useState(read);

  useEffect(() => {
    const sync = () => setSaved(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback((id) => {
    const current = read();
    const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const isSaved = useCallback((id) => saved.includes(id), [saved]);

  return { saved, toggle, isSaved };
}
