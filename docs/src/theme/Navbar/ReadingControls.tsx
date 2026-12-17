import React, { useEffect, useState } from 'react';
import { useColorMode } from '@docusaurus/theme-common';

type TextSize = 'small' | 'standard' | 'large';
const storageKey = 'journal-text-size';

export default function ReadingControls(): React.JSX.Element {
  const { colorMode, setColorMode } = useColorMode();
  const [textSize, setTextSize] = useState<TextSize>('standard');

  useEffect(() => {
    let savedSize: TextSize = 'standard';
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'small' || saved === 'large') savedSize = saved;
    } catch { /* Reading controls also work when browser storage is disabled. */ }
    document.documentElement.dataset.journalTextSize = savedSize;
    setTextSize(savedSize);
  }, []);

  const [focus, setFocus] = useState(true);
  useEffect(() => {
    try { setFocus(localStorage.getItem('journal-focus') !== 'off'); } catch { /* Optional preference. */ }
  }, []);
  useEffect(() => {
    if (focus) document.documentElement.dataset.journalFocus = 'on';
    else delete document.documentElement.dataset.journalFocus;
    try { localStorage.setItem('journal-focus', focus ? 'on' : 'off'); } catch { /* Session-only. */ }
  }, [focus]);

  function changeTextSize(value: TextSize): void {
    document.documentElement.dataset.journalTextSize = value;
    setTextSize(value);
    try { localStorage.setItem(storageKey, value); } catch { /* Session-only preference. */ }
  }

  const sizes: TextSize[] = ['small', 'standard', 'large'];
  const nextSize = sizes[(sizes.indexOf(textSize) + 1) % sizes.length];
  const label = textSize.charAt(0).toUpperCase() + textSize.slice(1);

  return (
    <div className="reading-controls" role="group" aria-label="Reading preferences">
      <button
        type="button"
        className="reading-controls__size"
        data-size={textSize}
        aria-label={`Text size: ${label}. Switch to ${nextSize}`}
        title={`Text size: ${label}`}
        onClick={() => changeTextSize(nextSize)}
      >
        <span aria-hidden="true">A<small>A</small></span>
      </button>
      <button
        type="button"
        className="reading-controls__focus"
        aria-label="Focus mode: collapse the side columns on posts"
        aria-pressed={focus}
        title="Focus mode"
        onClick={() => setFocus(!focus)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Dark theme"
        title={colorMode === 'dark' ? 'Dark theme' : 'Light theme'}
        aria-pressed={colorMode === 'dark'}
        onClick={() => setColorMode(colorMode === 'dark' ? 'light' : 'dark')}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          {colorMode === 'dark'
            ? <path d="M20 14a8.5 8.5 0 0 1-10-10 8.5 8.5 0 1 0 10 10Z" />
            : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>}
        </svg>
      </button>
    </div>
  );
}
