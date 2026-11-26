"use client";
import React, { memo, useCallback } from 'react';
import { useLenis } from 'lenis/react';
import { resumeData } from '@/data/resumeData';
import { ArrowUp } from 'lucide-react';

export const FooterSection = memo(function FooterSection() {
  const lenis = useLenis();

  const scrollToTop = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [lenis]);

  return (
    <footer className="w-full border-t border-[#2C3B37] bg-[#151E1C] text-[#96A59F]">
      <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <span className="w-7 h-7 rounded-full bg-[#B83B28] text-white inline-flex items-center justify-center shrink-0">
            <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
              <g fill="currentColor">
                <rect x="24" y="34" width="72" height="8.5" />
                <rect x="31" y="41" width="11.5" height="38" />
                <rect x="54.25" y="41" width="11.5" height="38" />
                <rect x="77.5" y="41" width="11.5" height="38" />
                <rect x="24" y="77.5" width="72" height="8.5" />
              </g>
            </svg>
          </span>
          <span className="font-semibold text-[#F2F5F2]">{resumeData.personalInfo.name}</span>
          <span aria-hidden="true">·</span>
          <span>
            {resumeData.education.university} &apos;{resumeData.education.classOf.slice(-2)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{resumeData.personalInfo.location}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono">
          <a
            href={resumeData.personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2 inline-flex items-center hover:text-[#F2F5F2] transition-colors"
          >
            GitHub
          </a>
          <a
            href={resumeData.personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2 inline-flex items-center hover:text-[#F2F5F2] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${resumeData.personalInfo.email}`}
            className="min-h-[44px] px-2 inline-flex items-center hover:text-[#F2F5F2] transition-colors"
          >
            Email
          </a>
          <a
            href="/api/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2 inline-flex items-center hover:text-[#F2F5F2] transition-colors"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] px-2.5 inline-flex items-center gap-1 text-[#F2F5F2] hover:text-[#F07A67] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
});

export default FooterSection;
