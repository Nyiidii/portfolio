import React from 'react';
import { motion } from 'framer-motion';

export function ScrollRevealParagraph({ lines, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {lines.map((line, index) => (
        <motion.p
          key={index}
          initial={{ opacity: 0.24, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.65 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="transition-colors"
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}

export function HairlineCapabilityCard({ title, tag, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative p-6 sm:p-8 lg:p-10 min-h-[260px] sm:min-h-[300px] flex flex-col justify-between bg-[#f4f1ea]/50 group"
    >
      {/* Animated Hairline Borders */}
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        className="origin-left absolute top-0 left-0 right-0 h-px bg-black/15"
      />
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        className="origin-right absolute bottom-0 left-0 right-0 h-px bg-black/15"
      />
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        className="origin-top absolute top-0 bottom-0 left-0 w-px bg-black/15"
      />
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.08 }}
        className="origin-bottom absolute top-0 bottom-0 right-0 w-px bg-black/15"
      />

      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display-condensed text-3xl sm:text-4xl font-bold uppercase text-[#111111] group-hover:text-black">
          {title}
        </h3>
        <span className="font-mono text-[11px] text-[#6b6862] shrink-0 pt-1">{tag}</span>
      </div>

      <p className="text-sm sm:text-base text-[#3b3935] leading-relaxed max-w-md pt-12">
        {description}
      </p>
    </motion.div>
  );
}
