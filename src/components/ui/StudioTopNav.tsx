"use client";
import React, { useState, useEffect, memo, useCallback, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { resumeData } from '@/data/resumeData';
import { GithubIcon, LinkedinIcon } from '@/components/ui/StudioIcons';
import { Menu, X } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  glaze: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'projects', label: 'Work', glaze: '#5EC2A6' },
  { id: 'skills', label: 'Stack', glaze: '#7CB1E8' },
  { id: 'about', label: 'About', glaze: '#F07A67' },
  { id: 'timeline', label: 'Path', glaze: '#E5A94C' },
  { id: 'contact', label: 'Reach', glaze: '#F5F7F4' },
];

function RomanSealSVG() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
      <g fill="currentColor">
        <rect x="24" y="34" width="72" height="8.5" />
        <rect x="31" y="41" width="11.5" height="38" />
        <rect x="54.25" y="41" width="11.5" height="38" />
        <rect x="77.5" y="41" width="11.5" height="38" />
        <rect x="24" y="77.5" width="72" height="8.5" />
      </g>
    </svg>
  );
}

export const StudioTopNav = memo(function StudioTopNav() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      if (
        typeof window !== 'undefined' &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40
      ) {
        setActiveSection('contact');
        return;
      }

      const scrollY = window.scrollY + 200;
      const ids = ['hero', ...NAV_ITEMS.map((item) => item.id)];

      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(ids[i]);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollTo = useCallback(
    (id: string) => {
      setMobileOpen(false);
      if (id === 'hero') {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.0 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const el = document.getElementById(id);
      if (el) {
        const offset = typeof window !== 'undefined' && window.innerWidth < 1024 ? -68 : -20;
        if (lenis) {
          lenis.scrollTo(el, { offset, duration: 1.0 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [lenis],
  );

  return (
    <>
      {/* Desktop: Pinned 68px Wet-Basalt Architectural Spine */}
      <aside
        aria-label="Site navigation"
        className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-[68px] bg-[#151E1C] text-[#F2F5F2] border-r border-[#2C3B37] flex-col items-center justify-between py-5"
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('hero');
          }}
          aria-label="Narciso III Javier, return to top"
          className="w-11 h-11 rounded-full bg-[#B83B28] text-white p-0.5 flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] hover:bg-[#992E1E] focus-visible:outline-offset-[-2px] transition-colors"
        >
          <span className="w-9 h-9 rounded-full flex items-center justify-center">
            <RomanSealSVG />
          </span>
        </a>

        <nav aria-label="Primary navigation" className="w-full flex flex-col items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative w-full min-h-[46px] flex items-center justify-center text-[11px] font-mono uppercase tracking-[0.08em] focus-visible:outline-offset-[-2px] transition-colors ${
                  isActive
                    ? 'text-[#F5F7F4] font-semibold bg-[#1D2926]'
                    : 'text-[#96A59F] hover:text-[#F2F5F2] hover:bg-[#1D2926]/60'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.glaze }}
                    className="absolute inset-y-1.5 left-0 w-[3px] rounded-r-[1px]"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex flex-col items-center gap-1.5">
          <a
            href={resumeData.personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="w-11 h-11 flex items-center justify-center text-[#96A59F] hover:text-[#F2F5F2] hover:bg-[#1D2926] rounded-[2px] focus-visible:outline-offset-[-2px] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={resumeData.personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="w-11 h-11 flex items-center justify-center text-[#96A59F] hover:text-[#F2F5F2] hover:bg-[#1D2926] rounded-[2px] focus-visible:outline-offset-[-2px] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="/api/resume"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Resume PDF"
            className="w-11 h-11 flex items-center justify-center bg-[#B83B28] hover:bg-[#992E1E] text-white text-[11px] font-mono font-bold uppercase tracking-wider rounded-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] focus-visible:outline-offset-[-2px] transition-colors"
          >
            CV
          </a>
        </div>
      </aside>

      {/* Mobile & Tablet: Compact Twilight Basalt Bar + Escape-Closable Drawer */}
      <header className="lg:hidden sticky top-0 z-50 w-full bg-[#151E1C]/95 backdrop-blur-md text-[#F2F5F2] border-b border-[#2C3B37]">
        <div className="w-full px-4 sm:px-6 h-[62px] flex items-center justify-between gap-3">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('hero');
            }}
            className="flex items-center gap-2.5 group min-h-[44px] min-w-0"
            aria-label="Narciso III Javier, return to top"
          >
            <span className="w-9 h-9 rounded-full bg-[#B83B28] text-white flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
              <RomanSealSVG />
            </span>
            <span className="flex flex-col leading-tight min-w-0">
              <span className="text-sm font-bold text-[#F2F5F2] tracking-tight truncate">
                {resumeData.personalInfo.name}
              </span>
              <span className="text-[10px] font-mono text-[#96A59F] truncate">
                {resumeData.education.university} · CS &apos;{resumeData.education.classOf.slice(-2)}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/api/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 min-h-[44px] bg-[#B83B28] hover:bg-[#992E1E] text-white text-xs font-mono font-semibold uppercase tracking-wider inline-flex items-center justify-center rounded-[2px] transition-colors"
            >
              Resume
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="min-h-[44px] px-3 flex items-center justify-center gap-1.5 border border-[#697B75] bg-[#1D2926] text-[#F2F5F2] text-xs font-mono font-semibold uppercase tracking-wider rounded-[2px] cursor-pointer"
            >
              {mobileOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Close</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-panel"
            aria-label="Mobile navigation"
            className="border-t border-[#2C3B37] bg-[#151E1C] px-4 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className={`relative w-full px-3 min-h-[46px] flex items-center justify-between text-sm font-mono uppercase tracking-wider rounded-[2px] transition-colors ${
                    isActive
                      ? 'bg-[#1D2926] text-[#F5F7F4] font-semibold'
                      : 'text-[#BCC6C1] hover:bg-[#1D2926]/70 hover:text-[#F2F5F2]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.glaze }}
                    className="w-2.5 h-2.5 rounded-full"
                  />
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#2C3B37] flex items-center gap-3 px-1">
              <a
                href={resumeData.personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-2.5 inline-flex items-center text-xs font-mono uppercase tracking-wider text-[#BCC6C1] hover:text-[#F2F5F2]"
              >
                GitHub
              </a>
              <a
                href={resumeData.personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-2.5 inline-flex items-center text-xs font-mono uppercase tracking-wider text-[#BCC6C1] hover:text-[#F2F5F2]"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${resumeData.personalInfo.email}`}
                className="min-h-[44px] px-2.5 inline-flex items-center text-xs font-mono uppercase tracking-wider text-[#BCC6C1] hover:text-[#F2F5F2]"
              >
                Email
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
});

export default StudioTopNav;
