import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

interface AutoScrollControlProps {
  active: boolean;
}

export const AutoScrollControl: React.FC<AutoScrollControlProps> = ({ active }) => {
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const isScrollingRef = useRef(false);
  const rafRef = useRef<number>(0);
  const scrollPosRef = useRef(0);

  // Start gentle auto-scroll shortly after envelope opens
  useEffect(() => {
    if (!active) {
      setIsAutoScrolling(false);
      isScrollingRef.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      scrollPosRef.current = window.pageYOffset || document.documentElement.scrollTop || 0;
      setIsAutoScrolling(true);
      isScrollingRef.current = true;
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [active]);

  // Smooth rAF scroll loop (temporarily overrides CSS scroll-behavior: smooth so mobile Safari/Chrome scrolls cleanly)
  useEffect(() => {
    if (!isAutoScrolling) {
      cancelAnimationFrame(rafRef.current);
      return;
    }

    const htmlEl = document.documentElement;
    const prevScrollBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';

    scrollPosRef.current = window.pageYOffset || htmlEl.scrollTop || 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      if (!isScrollingRef.current) return;
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      // ~44px per second for comfortable reading on mobile & desktop
      scrollPosRef.current += (dt / 1000) * 44;
      window.scrollTo(0, scrollPosRef.current);

      const maxScroll =
        Math.max(htmlEl.scrollHeight, document.body.scrollHeight) - window.innerHeight;
      if (maxScroll > 20 && scrollPosRef.current >= maxScroll - 4) {
        isScrollingRef.current = false;
        setIsAutoScrolling(false);
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafRef.current);
      htmlEl.style.scrollBehavior = prevScrollBehavior;
    };
  }, [isAutoScrolling]);

  // Pause auto-scroll when user taps/clicks, scrolls with wheel, or swipes on mobile
  useEffect(() => {
    if (!isAutoScrolling) return;

    let detach = () => {};
    // Small grace delay so the tap that started auto-scroll doesn't immediately cancel it
    const armTimer = window.setTimeout(() => {
      const pause = (e: Event) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest('[data-autoscroll-control="true"]')) return;
        isScrollingRef.current = false;
        setIsAutoScrolling(false);
      };

      window.addEventListener('touchstart', pause, { passive: true });
      window.addEventListener('mousedown', pause, { passive: true });
      window.addEventListener('wheel', pause, { passive: true });

      detach = () => {
        window.removeEventListener('touchstart', pause);
        window.removeEventListener('mousedown', pause);
        window.removeEventListener('wheel', pause);
      };
    }, 250);

    return () => {
      window.clearTimeout(armTimer);
      detach();
    };
  }, [isAutoScrolling]);

  if (!active) return null;

  const toggleAutoScroll = () => {
    const next = !isAutoScrolling;
    if (next) {
      scrollPosRef.current = window.pageYOffset || document.documentElement.scrollTop || 0;
    }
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
