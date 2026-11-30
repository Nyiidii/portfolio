import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import Monogram from './Monogram';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer className="relative bg-black text-white pt-16 sm:pt-20 overflow-hidden">
      {/* Monogram Straddling Cream-to-Black Boundary */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
        <Link to="/" aria-label="Back to top">
          <Monogram className="w-12 h-12" />
        </Link>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Left Navigation Links */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-eyebrow text-xs text-neutral-500 mb-1">DIRECTORY</span>
            <Link
              to="/"
              className="font-eyebrow text-lg sm:text-xl text-[#00d4ff] hover:text-white transition-colors w-fit"
            >
              THE WORK
            </Link>
            <Link
              to="/about"
              className="font-eyebrow text-lg sm:text-xl text-[#00d4ff] hover:text-white transition-colors w-fit"
            >
              ABOUT &amp; SEMINARS
            </Link>
            <Link
              to="/archive"
              className="font-eyebrow text-lg sm:text-xl text-[#00d4ff] hover:text-white transition-colors w-fit"
            >
              WORK ARCHIVE
            </Link>
          </div>

          {/* Right Freelance Contact Block */}
          <div className="md:col-span-7 md:text-right flex flex-col md:items-end gap-4">
            <p className="text-base sm:text-lg text-neutral-300 max-w-md">
              Reach out with freelance MERN projects, contract opportunities, or just to say &lsquo;hi&rsquo;.
            </p>

            <div className="flex flex-wrap items-center md:justify-end gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-[#00d4ff] hover:border-[#00d4ff] transition-colors text-sm sm:text-base font-medium cursor-pointer"
                title="Copy email address"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-[#22c55e]" />
                ) : (
                  <Copy className="w-4 h-4 opacity-80" />
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=Freelance%20MERN%20Project%20Inquiry`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00d4ff] text-black font-eyebrow text-xs tracking-wider hover:bg-white transition-colors"
              >
                EMAIL DIRECTLY
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {copied && (
              <span className="text-xs font-mono text-[#22c55e]">
                Copied {PROFILE.email} to clipboard
              </span>
            )}

            <div className="flex flex-wrap items-center md:justify-end gap-5 pt-2 text-xs font-mono text-neutral-400">
              <span>{PROFILE.location}</span>
              <span>{PROFILE.phone}</span>
            </div>

            <div className="flex items-center gap-4 pt-1">
              {PROFILE.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-eyebrow text-xs text-neutral-300 hover:text-[#00d4ff] transition-colors inline-flex items-center gap-1"
                >
                  {item.label}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Giant Outlined Wordmark Along Bottom Edge */}
      <div className="w-full overflow-hidden text-center leading-none -mb-3 sm:-mb-7 lg:-mb-10">
        <span className="font-display-condensed outlined-wordmark text-[clamp(4.25rem,17.5vw,16.5rem)] font-extrabold uppercase tracking-tight whitespace-nowrap block">
          NidhiSharma
        </span>
      </div>
    </footer>
  );
}
