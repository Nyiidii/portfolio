import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Monogram from './Monogram';
import { PROFILE } from '../data/portfolioData';

export default function Navbar({ darkSurface = false }) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isWork = pathname === '/' || pathname.startsWith('/work');
  const isAbout = pathname === '/about';
  const isArchive = pathname === '/archive';

  const pillClass =
    darkSurface || isArchive
      ? 'bg-black/75 text-white border border-white/15 backdrop-blur-md'
      : scrolled
      ? 'bg-[#f4f1ea]/85 text-[#111111] border border-black/10 backdrop-blur-md'
      : 'bg-[#f4f1ea]/65 text-[#111111] border border-transparent backdrop-blur-sm';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 lg:px-12 py-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1440px] mx-auto flex items-center justify-between"
        >
          {/* Left Slot: THE WORK */}
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              to="/"
              className={`font-eyebrow text-xs sm:text-[13px] px-3.5 py-1.5 rounded-full transition-all flex items-center gap-2 hover:border-[#00d4ff] ${pillClass}`}
            >
              <span>THE WORK</span>
              <span aria-hidden="true" className="text-[10px]">
                {isWork ? '●' : '○'}
              </span>
            </Link>
            <Link
              to="/archive"
              className={`hidden md:inline-flex font-eyebrow text-xs sm:text-[13px] px-3.5 py-1.5 rounded-full transition-all items-center gap-2 hover:border-[#00d4ff] ${pillClass}`}
            >
              <span>ARCHIVE</span>
              <span aria-hidden="true" className="text-[10px]">
                {isArchive ? '●' : '○'}
              </span>
            </Link>
          </div>

          {/* Center Slot: Circular N Monogram */}
          <Link
            to="/"
            aria-label="Nidhi Sharma Home"
            className="pointer-events-auto transition-transform duration-300 hover:scale-105"
          >
            <Monogram className="w-9 h-9 sm:w-10 sm:h-10" inverted={darkSurface} />
          </Link>

          {/* Right Slot: ABOUT ME + Mobile Menu Toggle */}
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              to="/about"
              className={`hidden sm:inline-flex font-eyebrow text-xs sm:text-[13px] px-3.5 py-1.5 rounded-full transition-all items-center gap-2 hover:border-[#00d4ff] ${pillClass}`}
            >
              <span aria-hidden="true" className="text-[10px]">
                {isAbout ? '●' : '○'}
              </span>
              <span>ABOUT &amp; SEMINARS</span>
            </Link>

            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden lg:inline-flex font-eyebrow text-[12px] px-4 py-1.5 rounded-full bg-[#111111] text-[#00d4ff] border border-white/15 hover:bg-black transition-colors"
            >
              HIRE ME
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`sm:hidden p-2 rounded-full transition-colors ${pillClass}`}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/95 text-white flex flex-col justify-between p-6 pt-24 sm:hidden backdrop-blur-md">
          <div className="flex flex-col gap-5">
            <span className="font-eyebrow text-xs text-neutral-400">NAVIGATION</span>
            <Link
              to="/"
              className="font-display-condensed text-5xl font-bold uppercase tracking-tight hover:text-[#00d4ff]"
            >
              The Work {isWork ? '●' : ''}
            </Link>
            <Link
              to="/about"
              className="font-display-condensed text-5xl font-bold uppercase tracking-tight hover:text-[#00d4ff]"
            >
              About &amp; Seminars {isAbout ? '●' : ''}
            </Link>
            <Link
              to="/archive"
              className="font-display-condensed text-5xl font-bold uppercase tracking-tight hover:text-[#00d4ff]"
            >
              Work Archive {isArchive ? '●' : ''}
            </Link>
          </div>

          <div className="border-t border-white/15 pt-6 space-y-3">
            <p className="text-xs font-mono text-neutral-400">AVAILABLE FOR FREELANCE</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="block text-lg font-medium text-[#00d4ff] break-all"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
