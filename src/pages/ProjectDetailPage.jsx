import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, PROFILE } from '../data/portfolioData';
import ProjectMockup from '../components/ProjectMockup';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const currentIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === slug)
  );
  const project = PROJECTS[currentIdx] || PROJECTS[0];
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-black text-white pt-24 sm:pt-32 pb-20" style={{ backgroundImage: project.glow }}>
      {/* Centered Project Switcher Pill (Matches Nathan Trost /work/* header) */}
      <div className="flex justify-center px-4 mb-10 sm:mb-14 relative z-20">
        <div className="relative">
          <button
            type="button"
            onClick={() => setSwitcherOpen((o) => !o)}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#141416]/90 border border-white/15 backdrop-blur-md font-eyebrow text-xs tracking-wider text-white hover:border-[#00d4ff] transition-colors cursor-pointer"
          >
            <span>{project.brand}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#00d4ff]" />
          </button>

          {switcherOpen && (
            <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-64 rounded-2xl bg-[#111113] border border-white/15 shadow-2xl p-2 space-y-1">
              {PROJECTS.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => {
                    setSwitcherOpen(false);
                    navigate(`/work/${item.slug}`);
                  }}
                  className={`w-full text-left px-3.5 py-2 rounded-xl font-eyebrow text-xs transition-colors cursor-pointer flex items-center justify-between ${
                    item.slug === project.slug
                      ? 'bg-[#00d4ff] text-black'
                      : 'text-neutral-200 hover:bg-white/10'
                  }`}
                >
                  <span>{item.brand}</span>
                  <span className="font-mono text-[10px] opacity-75">{item.year}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Asymmetric 2-Column Case Study Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <span className="font-eyebrow text-xs text-neutral-400 tracking-[0.16em] block">
              MY ROLE
            </span>
            <p className="text-base sm:text-lg text-white font-medium">{project.role}</p>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 text-neutral-300"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="pt-3">
              <a
                href={`mailto:${PROFILE.email}?subject=Project%20Inquiry%20(${encodeURIComponent(project.brand)})`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 border border-white/15 font-eyebrow text-xs text-[#00d4ff] hover:border-[#00d4ff] transition-colors"
              >
                DISCUSS SIMILAR BUILD
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs text-[#00d4ff]">{project.category}</span>
            <h1 className="font-display-condensed text-[clamp(2.6rem,6.5vw,5.4rem)] font-extrabold uppercase leading-[0.94]">
              {project.title}
            </h1>
            <p className="text-base sm:text-xl text-neutral-300 leading-relaxed max-w-2xl">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Metrics + Architecture Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 sm:py-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="p-4 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="font-mono text-[10px] text-neutral-400">{m.label}</div>
                  <div className="font-display-condensed text-2xl sm:text-3xl font-bold text-white mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <span className="font-eyebrow text-xs text-neutral-400 tracking-[0.16em] block">
                ENGINEERING HIGHLIGHTS
              </span>
              <ul className="space-y-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-[#00d4ff] font-mono text-xs pt-1">0{i + 1}</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[280px] sm:min-h-[360px]">
            <ProjectMockup type={project.mockupType} accent={project.accent} />
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <div className="pt-10 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to={`/work/${prevProject.slug}`}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 hover:border-[#00d4ff] font-eyebrow text-xs text-neutral-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#00d4ff]" />
            PREV: {prevProject.brand}
          </Link>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-eyebrow text-xs text-neutral-400 hover:text-[#00d4ff] cursor-pointer"
          >
            TOP
          </button>

          <Link
            to={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/15 hover:border-[#00d4ff] font-eyebrow text-xs text-neutral-200 transition-colors"
          >
            NEXT: {nextProject.brand}
            <ArrowRight className="w-4 h-4 text-[#00d4ff]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
