import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Award, Maximize2 } from 'lucide-react';
import {
  PROFILE,
  SEMINAR_PHOTOS,
  EXPERIENCE,
  TECH_STACK_TILES,
  FREELANCE_CAPABILITIES,
  ACHIEVEMENTS,
} from '../data/portfolioData';
import LightboxModal from '../components/LightboxModal';
import { HairlineCapabilityCard, ScrollRevealParagraph } from '../components/ScrollRevealLine';

function SeminarCounterShowcase({ onOpenLightbox }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });
  const dashOffset = useTransform(scrollYProgress, [0, 1], [188, 0]);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section ref={sectionRef} className="bg-black text-white py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="font-eyebrow text-xs text-[#00d4ff] tracking-[0.18em] block mb-2">
              LET&apos;S GET A LITTLE PERSONAL &amp; TECHNICAL
            </span>
            <h2 className="font-display-condensed text-5xl sm:text-7xl font-extrabold uppercase text-white">
              Seminars &amp; Forums
            </h2>
          </div>

          {/* Circular Progress Counter (01 to 05) */}
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                <circle
                  cx="32"
                  cy="32"
                  r="30"
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="2"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="30"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="2.5"
                  strokeDasharray="188"
                  style={{ strokeDashoffset: dashOffset }}
                />
              </svg>
              <span className="absolute font-display-condensed text-2xl font-bold text-white">
                0{activeSlide + 1}
              </span>
            </div>
            <div className="text-xs font-mono text-neutral-400">
              {SEMINAR_PHOTOS.length} CAPTURED MOMENTS
            </div>
          </div>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {SEMINAR_PHOTOS.map((item, idx) => (
            <motion.article
              key={item.id}
              onViewportEnter={() => setActiveSlide(idx)}
              viewport={{ amount: 0.45 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center rounded-2xl border border-white/12 bg-white/[0.02] p-5 sm:p-8"
            >
              <div className="lg:col-span-6">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  className="group relative w-full h-[260px] sm:h-[340px] rounded-xl overflow-hidden border border-white/10 block cursor-pointer rgb-card-media"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${item.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <span className="absolute top-3 right-3 p-2 rounded-full bg-black/70 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="font-mono text-xs text-[#00d4ff]">
                  0{idx + 1} / {item.tag}
                </div>
                <h3 className="font-display-condensed text-3xl sm:text-5xl font-bold uppercase text-white rgb-glitch">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                  {item.caption}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 hover:border-[#00d4ff] font-eyebrow text-xs text-[#00d4ff] transition-colors cursor-pointer"
                >
                  VIEW FULL PHOTO
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const portraitPhoto = SEMINAR_PHOTOS[4];

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#111111]">
      {/* 1. ABOUT HERO */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-44 pb-14 sm:pb-20">
        <div className="max-w-5xl">
          <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-4">
            ABOUT ME · FULL-STACK MERN ENGINEER
          </span>

          <h1 className="font-display-condensed text-[clamp(2.6rem,6.6vw,5.6rem)] font-extrabold uppercase leading-[0.95] text-[#111111]">
            I&apos;m Nidhi Sharma, a MERN developer who builds{' '}
            <span className="inline-block align-middle mx-1.5">
              <img
                src={portraitPhoto.src}
                alt="Nidhi Sharma portrait"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover object-top border border-black/20 inline-block"
              />
            </span>{' '}
            resilient web systems.{' '}
            <span className="font-normal text-[#4c4943]">
              I live at the intersection of clean React architecture, fast Node &amp; database queries, and real-world product delivery.
            </span>
          </h1>

          <div className="flex flex-wrap items-center gap-4 pt-8 border-t border-black/15 mt-10">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-eyebrow text-sm text-[#111111] hover:text-[#00d4ff] bg-white/70 border border-black/15 px-5 py-2.5 rounded-full transition-colors"
            >
              {PROFILE.email}
            </a>
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="font-eyebrow text-xs text-[#6b6862] hover:text-[#111111] inline-flex items-center gap-1"
              >
                {s.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PROFESSIONAL BIO (Scroll-Linked Line Reveal) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 border-t border-black/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-2">
              LET&apos;S TRY TO KEEP THINGS
            </span>
            <h2 className="font-display-condensed text-5xl sm:text-6xl font-extrabold uppercase">
              Professional
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ScrollRevealParagraph
              className="text-lg sm:text-2xl text-[#111111] leading-snug font-normal space-y-5"
              lines={[
                'I am a Full-Stack Software Developer specializing in the MERN stack (MongoDB, Express.js, React.js, Node.js) alongside PostgreSQL, REST APIs, JWT authentication, and Socket.IO real-time systems.',
                'Across two engineering internships—at Algorion Research and Analysis Pvt. Ltd and Growtrixx—I built responsive frontend interfaces, hardened backend APIs, and optimized relational & document database schemas.',
                'With 500+ Data Structures & Algorithms problems solved in C++ and hands-on projects spanning kernel-level eBPF security (Security OS) and local LLM automation (VoxOS), I bring Senior SDE rigor to freelance product engineering.',
              ]}
            />
          </div>
        </div>
      </section>

      {/* 3. TECH STACK TILES (Echoing Nathan Trost's Bordered Grid) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 border-t border-black/10">
        <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-2">
          TOOLS &amp; STACK
        </span>
        <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase mb-8">
          Core Engineering Stack
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {TECH_STACK_TILES.map((tile) => (
            <div
              key={tile.name}
              className="p-5 sm:p-6 border border-black/15 bg-white/40 flex flex-col justify-between min-h-[110px]"
            >
              <span className="font-mono text-[11px] uppercase text-[#6b6862]">{tile.group}</span>
              <span className="font-display-condensed text-2xl sm:text-3xl font-bold uppercase text-[#111111]">
                {tile.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EXPERIENCE & EDUCATION */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 border-t border-black/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-2">
              EXPERIENCE &amp; CREDENTIALS
            </span>
            <h2 className="font-display-condensed text-4xl sm:text-5xl font-extrabold uppercase">
              Track Record
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-8">
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="p-6 sm:p-8 border border-black/15 bg-white/45">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-display-condensed text-3xl font-bold uppercase">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-[#6b6862]">{exp.period}</span>
                </div>
                <div className="font-mono text-xs text-[#111111] mb-4">{exp.role}</div>
                <ul className="space-y-2 text-sm sm:text-base text-[#3b3935]">
                  {exp.points.map((pt, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="text-black/40">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS.map((ach) => (
                <div key={ach.title} className="p-5 border border-black/15 bg-white/35 space-y-2">
                  <div className="flex items-center gap-2 text-[#111111]">
                    <Award className="w-4 h-4 shrink-0" />
                    <h4 className="font-display-condensed text-xl font-bold uppercase">
                      {ach.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4a4742] leading-relaxed">{ach.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CAPABILITIES 2x2 */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
        <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-6">
          CAPABILITIES
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2">
          {FREELANCE_CAPABILITIES.map((cap, idx) => (
            <HairlineCapabilityCard key={cap.title} {...cap} index={idx} />
          ))}
        </div>
      </section>

      {/* 6. DARK MODE SEMINAR COUNTER SHOWCASE (All 5 Real Photos) */}
      <SeminarCounterShowcase onOpenLightbox={setLightboxIndex} />

      {/* 7. CLOSING CTA (Return to Cream) */}
      <section className="bg-[#f4f1ea] text-[#111111] py-16 sm:py-24 text-center px-5">
        <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.18em] block mb-3">
          OK, ENOUGH ABOUT ME
        </span>
        <h2 className="font-display-condensed text-4xl sm:text-6xl font-extrabold uppercase mb-8">
          Let&apos;s check out the work
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="px-8 py-3.5 rounded-full bg-[#111111] text-[#00d4ff] font-eyebrow text-sm tracking-wider hover:bg-black transition-colors"
          >
            THE WORK
          </Link>
          <Link
            to="/archive"
            className="px-8 py-3.5 rounded-full border border-black/20 font-eyebrow text-sm tracking-wider hover:border-black transition-colors"
          >
            WORK ARCHIVE
          </Link>
        </div>
      </section>

      <LightboxModal
        items={SEMINAR_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
