'use client';

import { useCallback, useEffect, useState } from 'react';
import Boot from '@/components/Boot';
import Frame from '@/components/Frame';
import Builds from '@/components/modules/Builds';
import Journey from '@/components/modules/Journey';
import Profile from '@/components/modules/Profile';
import Stack from '@/components/modules/Stack';
import Transmit from '@/components/modules/Transmit';
import SignalRun from '@/components/scroll/SignalRun';
import { NAV } from '@/content/nav';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { ERAS } from '@/content/journey';

export default function Page() {
  const [active, setActive] = useState(0);
  /* The intro plays once per browser session, then the site opens straight
     into the tabbed view. Signal Run is one click away in the top bar. */
  const [booted, setBooted] = useState(false);
  const [experience, setExperience] = useState<'console' | 'signal'>('console');
  useEffect(() => {
    if (window.sessionStorage.getItem('guri-booted')) setBooted(true);
  }, []);
  const finishBoot = useCallback(() => {
    window.sessionStorage.setItem('guri-booted', '1');
    setBooted(true);
  }, []);
  // era lives here so the selection persists across module switches
  const [era, setEra] = useState(ERAS.length - 1);
  const compact = useMediaQuery('(max-width: 860px)');

  const select = useCallback((i: number) => {
    setActive((cur) => (cur === i ? cur : i));
  }, []);

  /* Global 1–5 shortcut to switch modules (hint bar advertises it). */
  useEffect(() => {
    if (experience !== 'console') return;
    const onKey = (e: KeyboardEvent) => {
      // ignore when typing in a field
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key >= '1' && e.key <= String(NAV.length)) {
        select(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [experience, select]);

  const toScroll = useCallback(() => {
    window.scrollTo({ top: 0 });
    setExperience('signal');
  }, []);

  const toTabs = useCallback(() => {
    window.scrollTo({ top: 0 });
    setExperience('console');
  }, []);

  if (!booted) {
    return <Boot onDone={finishBoot} />;
  }

  if (experience === 'signal') {
    return <SignalRun onExit={toTabs} />;
  }

  return (
    <Frame
      active={active}
      onSelect={select}
      onExit={toScroll}
      fill={active === 2 || active === 4 || (active === 3 && compact)}
    >
      {active === 0 ? (
        <Profile revealed onGo={select} onScrollView={toScroll} />
      ) : active === 1 ? (
        <Builds />
      ) : active === 2 ? (
        <Journey era={era} setEra={setEra} />
      ) : active === 3 ? (
        <Stack />
      ) : (
        <Transmit />
      )}
    </Frame>
  );
}
