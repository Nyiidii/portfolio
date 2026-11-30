import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ArchivePage = lazy(() => import('./pages/ArchivePage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));

function AppShell() {
  const { pathname } = useLocation();
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const darkSurface = pathname.startsWith('/work');

  return (
    <div className="relative min-h-screen flex flex-col">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Fixed Subtle Film Grain Overlay */}
      <div className="film-grain pointer-events-none fixed inset-0 z-30" />

      <Navbar darkSurface={darkSurface} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#f4f1ea] text-[#111111] font-eyebrow text-sm">
              LOADING...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/archive" element={<ArchivePage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
