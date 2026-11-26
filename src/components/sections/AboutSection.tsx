"use client";
import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { containerVariants, cardVariants, headingVariants } from './shared';

export const AboutSection = memo(function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 w-full border-b border-[#B8C2BC] bg-[#E6EAE6]"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 cols): Wet-Basalt Academic Specification Monolith */}
          <motion.div
            variants={headingVariants}
            className="lg:col-span-5 bg-[#151E1C] text-[#F2F5F2] border border-[#2C3B37] p-6 sm:p-8 rounded-[2px] space-y-6"
          >
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#F07A67] font-semibold">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#F07A67]" />
                <span>Baguio City · BSCS &apos;{resumeData.education.classOf.slice(-2)}</span>
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95] text-[#F2F5F2]">
                Software built for real machines.
              </h2>
            </div>

            <dl className="border-t border-[#2C3B37] divide-y divide-[#2C3B37] text-sm">
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">
                  University
                </dt>
                <dd className="font-semibold text-[#F2F5F2] text-right">
                  {resumeData.education.university}
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">
                  Degree
                </dt>
                <dd className="font-medium text-[#DCE3DF] text-right">
                  {resumeData.education.degree}
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">
                  Expected
                </dt>
                <dd className="font-mono text-xs text-[#F2F5F2] text-right">
                  {resumeData.education.expectedGraduation}
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">GPA</dt>
                <dd className="font-mono text-sm font-semibold text-[#F07A67] text-right">
                  {resumeData.education.gpa}
                </dd>
              </div>
              <div className="py-3 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">
                  Location
                </dt>
                <dd className="font-medium text-[#DCE3DF] text-right">
                  {resumeData.personalInfo.location}
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column (7 cols): Kiln-Fired Glossy Porcelain Monograph */}
          <motion.div
            variants={cardVariants}
            className="lg:col-span-7 ceramic-glazed p-6 sm:p-9 lg:p-10 rounded-[2px] space-y-8"
          >
            <div className="space-y-5 text-base sm:text-[17px] text-[#2B3632] leading-[1.74] max-w-2xl">
              <p>
                I study Computer Science at{' '}
                <strong className="font-semibold text-[#151E1C]">
                  {resumeData.education.university}
                </strong>{' '}
                and build software aimed at software engineering, backend systems, and full-stack
                roles. My projects start from direct hardware or data friction: Tether connects
                Android to Linux boxes over SSH, SFTP, and embedded Tailscale using keys stored in
                Android Keystore, while geoCradle renders 13 Cordillera watersheds and municipal
                boundaries in Leaflet from PMTiles and GeoJSON.
              </p>
              <p className="text-[#36423E]">
                Lower in the stack, Campus Navigator CS312 pairs Go, Node.js, PHP, and MySQL in
                Docker Compose with a read/write mutex guarding shared graph state during concurrent
                Dijkstra routing queries. On Windows desktops, MultiTask ContextSwitch hooks Win32
                APIs and PyQt6 to detect browser AI output and return window focus automatically.
              </p>
            </div>

            <div className="border-t border-[#B8C2BC] pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#4F5C57]">
              <span className="inline-flex items-center gap-2 uppercase tracking-wider text-[#151E1C] font-semibold">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#1C5949]" />
                <span>Credentials</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Smart City Challenge, Certified Participant (2024)</span>
              <span aria-hidden="true">·</span>
              <span>AI Development Track, Specialization Certificate</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
});

export default AboutSection;
