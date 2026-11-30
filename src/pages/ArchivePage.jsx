import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, SEMINAR_PHOTOS } from '../data/portfolioData';
import ProjectMockup from '../components/ProjectMockup';
import LightboxModal from '../components/LightboxModal';

export default function ArchivePage() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const showProjects = filter === 'all' || filter === 'projects';
  const showSeminars = filter === 'all' || filter === 'seminars';

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#111111] pt-28 sm:pt-36 pb-20">
      {/* Overlaid Editorial Title + Filter Controls */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 sm:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-eyebrow text-xs text-[#6b6862] tracking-[0.18em] block mb-2">
              COMPLETE INDEX · PROJECTS &amp; SEMINARS
            </span>
            <h1 className="font-display-condensed text-[clamp(3.6rem,11vw,8.5rem)] font-extrabold uppercase leading-[0.88] text-[#111111] rgb-glitch">
              Archive
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'ALL ENTRIES' },
              { id: 'projects', label: 'MERN & SYSTEMS' },
              { id: 'seminars', label: 'SEMINAR PHOTOS' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full font-eyebrow text-xs tracking-wider transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#111111] text-[#00d4ff]'
                    : 'bg-white/70 border border-black/15 text-[#111111] hover:border-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Edge-to-Edge Responsive Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {showProjects &&
            PROJECTS.map((proj) => (
              <motion.div
                key={proj.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="group rounded-2xl border border-black/12 bg-[#0b0b0d] text-white p-5 flex flex-col justify-between min-h-[320px]"
                style={{ backgroundImage: proj.glow }}
              >
                <div className="mb-4 h-[175px]">
                  <ProjectMockup type={proj.mockupType} accent={proj.accent} compact />
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] text-[#00d4ff] block">
                      {proj.brand} · {proj.year}
                    </span>
                    <h2 className="font-display-condensed text-2xl font-bold uppercase leading-tight">
                      {proj.title}
                    </h2>
                  </div>
                  <Link
                    to={`/work/${proj.slug}`}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-[#00d4ff] hover:text-black transition-colors shrink-0"
                    aria-label={`View ${proj.title}`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}

          {showSeminars &&
            SEMINAR_PHOTOS.map((photo, idx) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="group relative rounded-2xl overflow-hidden border border-black/12 bg-neutral-900 min-h-[320px] text-left cursor-pointer rgb-card-media"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <span className="p-2 rounded-full bg-black/65 border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-[#00d4ff] block">
                      {photo.tag}
                    </span>
                    <h2 className="font-display-condensed text-2xl font-bold uppercase text-white">
                      {photo.title}
                    </h2>
                  </div>
                </div>
              </motion.button>
            ))}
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
