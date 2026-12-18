'use client';

import { VIEW_SWITCH } from '@/content/boot';

export type ViewMode = 'tabs' | 'scroll';

interface ViewToggleProps {
  current: ViewMode;
  onSwitch: () => void;
}

/* Two-option switch between the tabbed console and the single scrolling page.
   Both options are always visible, so visitors can see there are two ways to
   browse; the current one is lit, the other is one click away. */
export function ViewToggle({ current, onSwitch }: ViewToggleProps) {
  const opts: { id: ViewMode; label: string; hint: string }[] = [
    { id: 'tabs', label: VIEW_SWITCH.tabs, hint: VIEW_SWITCH.tabsHint },
    { id: 'scroll', label: VIEW_SWITCH.scroll, hint: VIEW_SWITCH.scrollHint },
  ];
  return (
    <div className="vtoggle" role="group" aria-label={VIEW_SWITCH.label}>
      <span className="vtoggle-label">{VIEW_SWITCH.label}</span>
      {opts.map((o) => {
        const on = o.id === current;
        return (
          <button
            key={o.id}
            type="button"
            className={`vtoggle-btn${on ? ' on' : ''}`}
            aria-pressed={on}
            title={o.hint}
            aria-label={`${o.label} view: ${o.hint}`}
            onClick={on ? undefined : onSwitch}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
