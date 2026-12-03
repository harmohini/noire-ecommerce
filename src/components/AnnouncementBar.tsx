import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const MESSAGES = [
  'Complimentary shipping on orders above $150',
  'Autumn / Winter Archive — Crafted in small batches',
  'Private atelier fittings in Paris, Copenhagen & New York',
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + MESSAGES.length) % MESSAGES.length);
  const next = () => setIndex((i) => (i + 1) % MESSAGES.length);

  return (
    <div className="bg-[#171717] text-[#F7F5F0] py-2.5 px-4 border-b border-[#2A2927]">
      <div className="mx-auto max-w-[1400px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous announcement"
          className="hidden sm:inline-flex p-1 text-[#969087] hover:text-[#F7F5F0] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>

        <div className="flex-1 text-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="text-[11px] tracking-[0.18em] uppercase font-normal truncate"
            >
              {MESSAGES[index]}
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next announcement"
          className="hidden sm:inline-flex p-1 text-[#969087] hover:text-[#F7F5F0] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
