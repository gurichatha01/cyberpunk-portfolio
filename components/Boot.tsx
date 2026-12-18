'use client';

import { useEffect, useRef } from 'react';
import { BOOT_DURATION, BOOT_LINES, BOOT_SKIP, BOOT_TITLE } from '@/content/boot';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface BootProps {
  /** called once the intro has played (or been skipped) */
  onDone: () => void;
}

/* A short, skippable intro. It plays once and then hands straight over to the
   site: visitors never have to make a choice before they see any content. */
export default function Boot({ onDone }: BootProps) {
  const reduced = useReducedMotion();
  const done = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (done.current) return;
      done.current = true;
      onDone();
    };
    if (reduced) {
      finish();
      return;
    }
    const t = window.setTimeout(finish, BOOT_DURATION);
    window.addEventListener('keydown', finish);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', finish);
    };
  }, [reduced, onDone]);

  return (
    <div className="boot" role="dialog" aria-modal="true" aria-label="Loading portfolio">
      <div className="boot-grid" aria-hidden="true" />
      <div className="bootcore">
        <div className="bootlog" aria-live="polite">
          <div className="ln big disp" style={{ animationDelay: '0.05s' }}>
            {BOOT_TITLE}
          </div>
          {BOOT_LINES.map((line) => (
            <div className="ln" key={line.text} style={{ animationDelay: `${line.delay}s` }}>
              {line.text}
            </div>
          ))}
        </div>
        <button
          className="bootskip"
          type="button"
          onClick={() => {
            if (done.current) return;
            done.current = true;
            onDone();
          }}
        >
          {BOOT_SKIP}
        </button>
      </div>
    </div>
  );
}
