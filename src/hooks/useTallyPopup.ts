import { useEffect } from 'react';

const TALLY_FORM_ID = 'WO7yRL';

// Extend Window type for Tally popup widget
declare global {
  interface Window {
    Tally?: {
      openPopup: (formId: string, options?: Record<string, unknown>) => void;
      closePopup: (formId: string) => void;
    };
    TallyConfig?: Record<string, unknown>;
  }
}

/**
 * Loads the Tally embed script once and exposes `openTallyPopup()` globally.
 * Call openTallyPopup() from any button to open the INITIALIZE NOIR form.
 */
export function useTallyPopup() {
  useEffect(() => {
    // Avoid loading the script more than once
    if (document.getElementById('tally-js')) return;

    const script = document.createElement('script');
    script.id = 'tally-js';
    script.src = 'https://tally.so/widgets/embed.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Don't remove on unmount — script stays for lifetime of page
    };
  }, []);

  const openPopup = () => {
    if (window.Tally) {
      window.Tally.openPopup(TALLY_FORM_ID, {
        layout: 'modal',
        width: 700,
        autoClose: 3000,         // auto-close 3s after submission
        hideTitle: false,
        overlay: true,
        emoji: { text: '👋', animation: 'wave' },
      });
    } else {
      // Fallback: open in new tab if script hasn't loaded yet
      window.open(`https://tally.so/r/${TALLY_FORM_ID}`, '_blank', 'noopener,noreferrer');
    }
  };

  return { openPopup };
}
