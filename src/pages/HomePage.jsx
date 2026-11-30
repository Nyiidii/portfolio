import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Cloud, Check, Copy, Maximize2 } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  SEMINAR_PHOTOS,
  FREELANCE_CAPABILITIES,
  EXPERIENCE,
  TECH_STACK_TILES,
} from '../data/portfolioData';
import ProjectMockup from '../components/ProjectMockup';
import LightboxModal from '../components/LightboxModal';
import { HairlineCapabilityCard, ScrollRevealParagraph } from '../components/ScrollRevealLine';

function AdditionalProjectsRail({ projects }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });
  const dashOffset = useTransform(scrollYProgress, [0, 1], [138, 0]);
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Sticky Left Rail (Desktop) */}
      <div className="lg:col-span-3 lg:sticky lg:top-28 flex lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0">
        {projects.map((proj, idx) => {
          const isActive = idx === activeIdx;
          return (
            <a
              key={proj.slug}
              href={`#project-${proj.slug}`}
              onClick={() => setActiveIdx(idx)}
              className={`group flex items-center gap-3.5 px-3 py-2.5 rounded-full lg:rounded-2xl border transition-all shrink-0 ${
                isActive
                  ? 'border-white/25 bg-white/[0.06]'
                  : 'border-white/10 bg-transparent hover:border-white/20'
              }`}
            >
              <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                <svg className="w-11 h-11 -rotate-90" viewBox="0 0 48 48">
                  <circle
                    cx="24"
                    cy="24"
                    r="21"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="2"
                  />
                  {isActive && (
                    <motion.circle
                      cx="24"
                      cy="24"
                      r="21"
                      fill="none"
                      stroke="#00d4ff"
                      strokeWidth="2.5"
                      strokeDasharray="138"
                      style={{ strokeDashoffset: dashOffset }}
                    />
                  )}
                </svg>
                <span className="absolute font-display-condensed text-sm font-bold tracking-wider text-white">
                  {proj.shortCode}
                </span>
              </div>
              <div className="text-left pr-2">
                <div className="font-eyebrow text-[11px] text-[#00d4ff]">{proj.brand}</div>
                <div className="text-xs text-neutral-400 hidden sm:block line-clamp-1">
                  {proj.stack.slice(0, 3).join(' · ')}
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Right Project Cards */}
      <div className="lg:col-span-9 space-y-8 sm:space-y-12">
        {projects.map((proj, idx) => (
          <motion.article
            id={`project-${proj.slug}`}
            key={proj.slug}
            onViewportEnter={() => setActiveIdx(idx)}
            viewport={{ amount: 0.45 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="group relative rounded-2xl border border-white/12 bg-[#070708] overflow-hidden p-5 sm:p-8 lg:p-10"
            style={{ backgroundImage: proj.glow }}
          >
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="xl:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-eyebrow text-xs text-neutral-400">{proj.brand}</span>
                  <span className="text-neutral-600">·</span>
                  <span className="font-mono text-[11px] text-[#00d4ff]">{proj.year}</span>
                </div>

                <h3 className="font-display-condensed text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-white leading-[0.95]">
                  {proj.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {proj.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3">
                  <Link
                    to={`/work/${proj.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black/75 border border-white/15 backdrop-blur-md font-eyebrow text-xs tracking-wider text-[#00d4ff] hover:border-[#00d4ff] hover:bg-black transition-all"
                  >
                    LEARN MORE
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="xl:col-span-6 min-h-[220px] sm:min-h-[250px] transition-transform duration-500 group-hover:-translate-y-1">
                <ProjectMockup type={proj.mockupType} accent={proj.accent} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [copied, setCopied] = useState(false);

  const featured = PROJECTS[0];
  const related = PROJECTS[1];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const marqueeRowOne = [
    ...SEMINAR_PHOTOS.slice(0, 3).map((p, idx) => ({ kind: 'photo', photo: p, idx })),
    { kind: 'project', project: PROJECTS[0] },
    { kind: 'project', project: PROJECTS[1] },
  ];

  const marqueeRowTwo = [
    { kind: 'project', project: PROJECTS[2] },
    ...SEMINAR_PHOTOS.slice(2, 5).map((p, idx) => ({ kind: 'photo', photo: p, idx: idx + 2 })),
    { kind: 'project', project: PROJECTS[3] },
  ];

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#111111]">
      {/* 1. HERO SECTION (Warm Cream) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 lg:pt-44 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <span className="font-eyebrow text-xs sm:text-sm tracking-[0.12em] text-[#111111] block">
              HI! I&apos;M {PROFILE.name.toUpperCase()}
            </span>
            <p className="text-sm sm:text-base text-[#6b6862] max-w-xs leading-relaxed">
              Senior-mindset Full-Stack MERN Engineer crafting production React interfaces, scalable Node.js APIs, and real-time systems for freelance clients.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] text-white hover:bg-black font-eyebrow text-xs tracking-wider transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#22c55e]" />
                    COPIED EMAIL
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#00d4ff]" />
                    COPY EMAIL
                  </>
                )}
              </button>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-black/20 hover:border-black font-eyebrow text-xs tracking-wider transition-colors"
              >
                SEMINARS &amp; BIO
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="font-display-condensed text-[clamp(2.85rem,7.2vw,6.4rem)] font-extrabold uppercase text-[#111111] rgb-glitch"
            >
              {PROFILE.roleHeadline}
            </motion.h1>
          </div>
        </div>

        {/* 1px Hairline Divider + 3-Part Metadata Strip */}
        <div className="mt-10 sm:mt-16 pt-5 border-t border-black/15 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-[#111111] font-medium">
            <span className="text-[#6b6862]">Based in</span>
            <Cloud className="w-4 h-4 text-[#6b6862]" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex items-center sm:justify-center gap-2 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] animate-pulse shrink-0" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="sm:text-right font-mono text-xs text-[#6b6862]">
            MERN · POSTGRESQL · SOCKET.IO · 500+ DSA
          </div>
        </div>
      </section>

      {/* 2. OPPOSING DUAL-ROW PROJECT & SEMINAR MARQUEE */}
      <section className="marquee-wrapper py-6 sm:py-10 overflow-hidden space-y-4 sm:space-y-5">
        {/* Row 1 -> Left */}
        <div className="animate-marquee-left gap-4 sm:gap-5 px-2">
          {[...marqueeRowOne, ...marqueeRowOne].map((item, i) => (
            <div
              key={`r1-${i}`}
              className="group w-[260px] sm:w-[340px] lg:w-[400px] h-[175px] sm:h-[220px] shrink-0 rounded-xl overflow-hidden border border-black/10 bg-[#111111] relative"
            >
              {item.kind === 'photo' ? (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(item.idx)}
                  className="w-full h-full relative text-left cursor-pointer rgb-card-media"
                >
                  <img
                    src={item.photo.src}
                    alt={item.photo.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${item.photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4 flex flex-col justify-end">
                    <span className="font-mono text-[10px] text-[#00d4ff]">{item.photo.tag}</span>
                    <span className="font-display-condensed text-xl font-bold uppercase text-white">
                      {item.photo.title}
                    </span>
                  </div>
                </button>
              ) : (
                <Link to={`/work/${item.project.slug}`} className="block w-full h-full p-3 bg-[#0a0a0c]">
                  <ProjectMockup type={item.project.mockupType} accent={item.project.accent} compact />
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Row 2 -> Right */}
        <div className="animate-marquee-right gap-4 sm:gap-5 px-2">
          {[...marqueeRowTwo, ...marqueeRowTwo].map((item, i) => (
            <div
              key={`r2-${i}`}
              className="group w-[260px] sm:w-[340px] lg:w-[400px] h-[175px] sm:h-[220px] shrink-0 rounded-xl overflow-hidden border border-black/10 bg-[#111111] relative"
            >
              {item.kind === 'photo' ? (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(item.idx)}
                  className="w-full h-full relative text-left cursor-pointer rgb-card-media"
                >
                  <img
                    src={item.photo.src}
                    alt={item.photo.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${item.photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent p-4 flex flex-col justify-end">
                    <span className="font-mono text-[10px] text-[#00d4ff]">{item.photo.tag}</span>
                    <span className="font-display-condensed text-xl font-bold uppercase text-white">
                      {item.photo.title}
                    </span>
                  </div>
                </button>
              ) : (
                <Link to={`/work/${item.project.slug}`} className="block w-full h-full p-3 bg-[#0a0a0c]">
                  <ProjectMockup type={item.project.mockupType} accent={item.project.accent} compact />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Smooth Cream-to-Black Transition Band */}
      <div className="h-16 sm:h-24 bg-gradient-to-b from-[#f4f1ea] via-[#6e6c67] to-black" />

      {/* 3. DARK SHOWCASE: FEATURED + RELATED + ADDITIONAL + SEMINARS */}
      <div className="bg-black text-white">
        {/* FEATURED PROJECT */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-16 sm:pb-24">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 sm:mb-14">
            <span className="font-eyebrow text-xs sm:text-sm text-neutral-400 tracking-[0.16em]">
              FEATURED WORK
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display-condensed text-[clamp(2.8rem,7vw,5.8rem)] font-extrabold uppercase text-white rgb-glitch"
            >
              {featured.brand}
            </motion.h2>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
              {featured.tagline}. Built end-to-end with React, Node.js, Express, MongoDB, and Socket.IO.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group rounded-2xl border border-white/12 bg-[#06080d] p-6 sm:p-10 lg:p-12 overflow-hidden"
            style={{ backgroundImage: featured.glow }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="font-mono text-xs text-[#00d4ff]">{featured.category}</span>
                <h3 className="font-display-condensed text-3xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">
                  {featured.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {featured.summary}
                </p>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
                  {featured.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-[10px] text-neutral-500">{m.label}</div>
                      <div className="font-display-condensed text-xl sm:text-2xl font-bold text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to={`/work/${featured.slug}`}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-black/75 border border-white/15 backdrop-blur-md font-eyebrow text-xs tracking-wider text-[#00d4ff] hover:border-[#00d4ff] hover:bg-black transition-all"
                  >
                    LEARN MORE
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[250px] sm:min-h-[300px]">
                <ProjectMockup type={featured.mockupType} accent={featured.accent} />
              </div>
            </div>
          </motion.div>
        </section>

        {/* RELATED PROJECTS */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24">
          <span className="font-eyebrow text-xs text-neutral-400 tracking-[0.16em] block mb-6">
            RELATED PROJECTS
          </span>

          <div
            className="group rounded-2xl border border-white/12 bg-[#070a09] p-6 sm:p-8 lg:p-10"
            style={{ backgroundImage: related.glow }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 min-h-[220px]">
                <ProjectMockup type={related.mockupType} accent={related.accent} />
              </div>

              <div className="lg:col-span-7 space-y-4">
                <span className="font-mono text-xs text-emerald-400">{related.brand} · {related.year}</span>
                <h3 className="font-display-condensed text-3xl sm:text-5xl font-bold uppercase text-white leading-[0.95]">
                  {related.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-xl">
                  {related.summary}
                </p>
                <div className="pt-2">
                  <Link
                    to={`/work/${related.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black/75 border border-white/15 backdrop-blur-md font-eyebrow text-xs tracking-wider text-[#00d4ff] hover:border-[#00d4ff] transition-all"
                  >
                    LEARN MORE
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ADDITIONAL PROJECTS (Sticky Rail + SVG Progress Ring) */}
        <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28">
          <span className="font-eyebrow text-xs text-neutral-400 tracking-[0.16em] block mb-8">
            ADDITIONAL PROJECTS
          </span>
          <AdditionalProjectsRail projects={PROJECTS} />
        </section>

        {/* SEMINARS & INDUSTRY PRESENCE (All 5 Uploaded Photos) */}
        <section
          id="seminars"
          className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28 border-t border-white/10 pt-16 sm:pt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <span className="font-eyebrow text-xs text-[#00d4ff] tracking-[0.16em] block mb-2">
                SEMINARS · FORUMS · INDUSTRY VISITS
              </span>
              <h2 className="font-display-condensed text-4xl sm:text-6xl font-extrabold uppercase text-white">
                In the Room &amp; On the Floor
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 max-w-md">
              Snapshots from technical seminars, SAP industry sessions, and engineering roundtables—where architecture ideas are pressure-tested with peers.
            </p>
          </div>

          {/* Responsive Editorial Photo Grid (All 5 Real Seminar Photos) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {SEMINAR_PHOTOS.map((photo, idx) => {
              const spanClass =
                idx === 0
                  ? 'sm:col-span-1 lg:col-span-4 lg:row-span-2 min-h-[380px] sm:min-h-[460px]'
                  : 'sm:col-span-1 lg:col-span-4 min-h-[240px] sm:min-h-[250px]';

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`group relative rounded-2xl overflow-hidden border border-white/12 bg-neutral-950 text-left cursor-pointer rgb-card-media ${spanClass}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent p-5 flex flex-col justify-between">
                    <div className="flex justify-end">
                      <span className="p-2 rounded-full bg-black/60 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-[#00d4ff] block mb-1">
                        {photo.tag}
                      </span>
                      <h3 className="font-display-condensed text-2xl sm:text-3xl font-bold uppercase text-white leading-none">
                        {photo.title}
                      </h3>
                      <p className="text-xs text-neutral-300 mt-1.5 line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Smooth Black-to-Cream Transition */}
      <div className="h-14 sm:h-20 bg-gradient-to-b from-black via-[#5f5d58] to-[#f4f1ea]" />

      {/* 4. FREELANCE CAPABILITIES (2x2 Hairline Bento Grid on Cream) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-6">
            <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-2">
              FREELANCE SERVICES · SENIOR SDE APPROACH
            </span>
            <h2 className="font-display-condensed text-4xl sm:text-6xl font-extrabold uppercase text-[#111111]">
              How I Help Teams Ship
            </h2>
          </div>
          <div className="lg:col-span-6">
            <ScrollRevealParagraph
              className="text-base sm:text-lg text-[#3b3935] leading-relaxed"
              lines={[
                'Clients hire me not just to write React components, but to own database design, API security, real-time reliability, and deployment.',
                'Backed by 500+ DSA problems in C++ and production internship delivery at Algorion Research and Growtrixx.',
              ]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {FREELANCE_CAPABILITIES.map((cap, idx) => (
            <HairlineCapabilityCard key={cap.title} {...cap} index={idx} />
          ))}
        </div>

        {/* Experience & Core Stack Strip */}
        <div className="mt-16 pt-12 border-t border-black/15 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block">
              RECENT ENGINEERING EXPERIENCE
            </span>
            {EXPERIENCE.map((exp) => (
              <div key={exp.company} className="pb-5 border-b border-black/10 last:border-b-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display-condensed text-2xl sm:text-3xl font-bold uppercase">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-[#6b6862]">{exp.period}</span>
                </div>
                <div className="font-mono text-xs text-[#111111] mt-1 mb-2">{exp.role}</div>
                <p className="text-sm text-[#4a4742] leading-relaxed">{exp.points[0]}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7">
            <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.16em] block mb-4">
              PRODUCTION STACK
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {TECH_STACK_TILES.map((tile) => (
                <div
                  key={tile.name}
                  className="p-4 border border-black/12 bg-white/40 hover:bg-white/80 hover:border-black/30 transition-all flex flex-col justify-between min-h-[84px]"
                >
                  <span className="font-mono text-[10px] uppercase text-[#6b6862]">
                    {tile.group}
                  </span>
                  <span className="font-display-condensed text-xl font-bold uppercase text-[#111111]">
                    {tile.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM PAGE TRANSITION CTA (Warm Cream) */}
      <section className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 text-center">
        <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.18em] block mb-4">
          WELL, WE&apos;VE COME TO THE BOTTOM OF THE PAGE
        </span>
        <h2 className="font-display-condensed text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase text-[#111111] max-w-3xl mx-auto mb-10">
          Ready to launch your MERN product or explore my full story?
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-xl mx-auto">
          <Link
            to="/about"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/80 backdrop-blur-md border border-black/15 font-eyebrow text-sm tracking-wider text-[#111111] hover:bg-[#111111] hover:text-[#00d4ff] transition-all"
          >
            ABOUT &amp; SEMINARS
          </Link>
          <Link
            to="/archive"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/80 backdrop-blur-md border border-black/15 font-eyebrow text-sm tracking-wider text-[#111111] hover:bg-[#111111] hover:text-[#00d4ff] transition-all"
          >
            WORK ARCHIVE
          </Link>
          <a
            href={`mailto:${PROFILE.email}`}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#111111] text-[#00d4ff] border border-black font-eyebrow text-sm tracking-wider hover:bg-black transition-all"
          >
            HIRE FOR FREELANCE
          </a>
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
