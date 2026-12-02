import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface AutoScrollControlProps {
  active: boolean;
}

export const AutoScrollControl: React.FC<AutoScrollControlProps> = ({ active }) => {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const isScrollingRef = useRef(false);
  const rafRef = useRef<number>(0);
  const accumRef = useRef(0);

  // Start gentle auto-scroll shortly after envelope opens
  useEffect(() => {
    if (!active) {
      setIsAutoScrolling(false);
      isScrollingRef.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      setIsAutoScrolling(true);
      isScrollingRef.current = true;
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [active]);

  // Smooth rAF scroll loop
  useEffect(() => {
    if (!isAutoScrolling) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    let lastTime = performance.now();
    accumRef.current = 0;

    const step = (now: number) => {
      if (!isScrollingRef.current) return;
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      // ~42px per second for comfortable reading
      accumRef.current += (dt / 1000) * 42;
      if (accumRef.current >= 1) {
        const px = Math.floor(accumRef.current);
        accumRef.current -= px;
        window.scrollBy(0, px);
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        isScrollingRef.current = false;
        setIsAutoScrolling(false);
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isAutoScrolling]);

  // Pause auto-scroll on user tap/click, wheel, or touch swipe
  useEffect(() => {
    if (!isAutoScrolling) return;

    const pause = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-autoscroll-control="true"]')) return;
      isScrollingRef.current = false;
      setIsAutoScrolling(false);
    };

    window.addEventListener('pointerdown', pause, { passive: true });
    window.addEventListener('wheel', pause, { passive: true });
    window.addEventListener('touchmove', pause, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', pause);
      window.removeEventListener('wheel', pause);
      window.removeEventListener('touchmove', pause);
    };
  }, [isAutoScrolling]);

  if (!active) return null;

  const toggleAutoScroll = () => {
    const next = !isAutoScrolling;
    isScrollingRef.current = next;
    setIsAutoScrolling(next);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40" data-autoscroll-control="true">
      <button
        type="button"
        onClick={toggleAutoScroll}
        title={isAutoScrolling ? 'Chạm để dừng lướt' : 'Tiếp tục tự động lướt'}
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full backdrop-blur-md shadow-xl transition-all duration-300 border ${
          isAutoScrolling
            ? 'bg-[#7B111E]/95 text-[#FAF6F2] border-[#C8A97E]/70'
            : 'bg-[#FAF8F5]/95 text-[#2B1F20] border-[#DED9D2] hover:border-[#7B111E]'
        }`}
      >
        {isAutoScrolling ? (
          <Pause className="w-3.5 h-3.5 text-[#E5D1B0] fill-[#E5D1B0]" />
        ) : (
          <Play className="w-3.5 h-3.5 text-[#7B111E] fill-[#7B111E]" />
        )}
        <span className="text-[10px] tracking-[0.16em] uppercase font-semibold">
          {isAutoScrolling ? 'Dừng Lướt' : 'Tự Lướt'}
        </span>
      </button>
    </div>
  );
};
