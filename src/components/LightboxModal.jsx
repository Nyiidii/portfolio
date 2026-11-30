import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (activeIndex === null || activeIndex === undefined) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || activeIndex === undefined) return null;

  const item = items[activeIndex];
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo viewer"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lg:col-span-8 relative rounded-xl overflow-hidden bg-neutral-950 border border-white/15 flex items-center justify-center max-h-[75vh]">
          <img
            src={item.src}
            alt={item.title}
            className="w-full h-full max-h-[75vh] object-contain"
          />
        </div>

        <div className="lg:col-span-4 text-white space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#00d4ff]">
            <span>{item.tag}</span>
            <span>
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <h3 className="font-display-condensed text-3xl sm:text-4xl font-bold uppercase leading-none">
            {item.title}
          </h3>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            {item.caption}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-eyebrow transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              PREV
            </button>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00d4ff] text-black hover:bg-white text-xs font-eyebrow transition-colors cursor-pointer"
            >
              NEXT
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
