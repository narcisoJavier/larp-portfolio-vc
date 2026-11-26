"use client";
import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { timelineMilestones, type TimelineEntry } from '@/data/resumeData';
import { containerVariants, cardVariants, headingVariants } from './shared';

const CATEGORY_COLOR: Record<TimelineEntry['category'], { text: string; dot: string }> = {
  Engineering: { text: 'text-[#24496E]', dot: '#24496E' },
  Certification: { text: 'text-[#8F5710]', dot: '#8F5710' },
  Education: { text: 'text-[#1C5949]', dot: '#1C5949' },
};

const DIAGONAL_INDENT_CLASSES = [
  'lg:ml-0 lg:max-w-[82%]',
  'lg:ml-[6%] lg:max-w-[82%]',
  'lg:ml-[12%] lg:max-w-[82%]',
  'lg:ml-[18%] lg:max-w-[82%]',
];

export const TimelineSection = memo(function TimelineSection() {
  return (
    <section
      id="timeline"
      className="scroll-mt-20 w-full bg-[#D5DBD5]"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12"
      >
        {/* Top Row: Display Header + Context */}
        <motion.div
          variants={headingVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#98A49E] pb-6"
        >
          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#B83B28] font-semibold">
              2023 – 2027
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.92] text-[#151E1C]">
              Build Log
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#36423E] leading-relaxed max-w-md">
            Saint Louis University coursework, competition credentials, and public engineering builds
            stepped chronologically.
          </p>
        </motion.div>

        {/* Diagonal Elevation Ascent */}
        <ol className="space-y-5">
          {timelineMilestones.map((entry, idx) => {
            const palette = CATEGORY_COLOR[entry.category];
            const diagonalOffset = DIAGONAL_INDENT_CLASSES[idx] || DIAGONAL_INDENT_CLASSES[3];

            return (
              <motion.li
                key={`${entry.period}-${entry.title}`}
                variants={cardVariants}
                className={`ceramic-glazed ${diagonalOffset} p-6 sm:p-7 rounded-[2px] grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start`}
              >
                <div className="sm:col-span-3 space-y-1.5">
                  <p
                    className={`font-display text-3xl sm:text-4xl font-extrabold leading-none ${palette.text}`}
                  >
                    {entry.period}
                  </p>
                  <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#4F5C57]">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: palette.dot }}
                      className="w-2 h-2 rounded-full shrink-0"
                    />
                    <span>{entry.category}</span>
                  </p>
                </div>

                <div className="sm:col-span-9 space-y-2.5">
                  <div className="space-y-0.5">
                    <h3 className="text-lg sm:text-xl font-bold text-[#151E1C] tracking-tight">
                      {entry.title}
                    </h3>
                    <p className="text-xs font-mono text-[#4F5C57]">{entry.organization}</p>
                  </div>

                  <p className="text-sm text-[#2B3632] leading-relaxed">{entry.summary}</p>

                  <ul className="space-y-1.5 text-sm text-[#36423E] list-disc pl-5">
                    {entry.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </motion.div>
    </section>
  );
});

export default TimelineSection;
