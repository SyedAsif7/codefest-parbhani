import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  pill: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  dark?: boolean;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  pill,
  titleLine1,
  titleLine2,
  description,
  dark = false,
  centered = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 ${centered ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF5A1F]">
        {pill}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-[1.08] ${
          dark ? 'text-white' : 'text-[#0B192C]'
        }`}
      >
        {titleLine1}
        <br />
        <span className={dark ? 'text-slate-300' : 'text-[#0B192C]/85'}>{titleLine2}</span>
      </h2>
      <p
        className={`mt-4 text-base sm:text-lg leading-relaxed ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        {description}
      </p>
    </motion.div>
  );
};
