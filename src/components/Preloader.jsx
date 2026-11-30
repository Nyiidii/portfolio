import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Monogram from './Monogram';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let frame;
    const duration = 780;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 140);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
          onClick={() => {
            setVisible(false);
            onComplete?.();
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#f4f1ea] text-[#111111] overflow-hidden cursor-pointer"
          aria-label="Loading portfolio"
        >
          <div className="film-grain pointer-events-none fixed inset-0 z-0" />

          <div className="relative z-10 flex justify-center pt-7">
            <Monogram className="w-11 h-11" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center px-6">
            <span className="font-eyebrow text-xs tracking-[0.2em] text-[#6b6862] mb-2">
              FULL-STACK MERN ENGINEER
            </span>
            <div className="font-display-condensed text-[clamp(4.5rem,14vw,10rem)] font-extrabold leading-none tabular-nums">
              {String(count).padStart(2, '0')}
            </div>
          </div>

          <div className="relative z-10 w-full overflow-hidden text-center leading-none -mb-3 sm:-mb-6">
            <span className="font-display-condensed outlined-wordmark-dark text-[clamp(4rem,16vw,14rem)] font-extrabold uppercase tracking-tight whitespace-nowrap block">
              NidhiSharma
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
