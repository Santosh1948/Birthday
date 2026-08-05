import { useState, useEffect, useCallback } from 'react';
import { cutePopups } from '../data/content';

export function useRandomPopup(enabled = true) {
  const [popup, setPopup] = useState(null);

  const showRandomPopup = useCallback(() => {
    const random = cutePopups[Math.floor(Math.random() * cutePopups.length)];
    setPopup(random);
    setTimeout(() => setPopup(null), 3500);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const initialDelay = setTimeout(showRandomPopup, 8000);

    const interval = setInterval(() => {
      if (Math.random() > 0.4) {
        showRandomPopup();
      }
    }, 15000);

    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, [enabled, showRandomPopup]);

  return { popup, showRandomPopup };
}
