import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LenisProvider } from './context/LenisContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InitialLoader } from './components/InitialLoader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { MobileBottomNav } from './components/MobileBottomNav';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const SkillsPage = lazy(() => import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

export const App: React.FC = () => {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <LenisProvider>
        {/* Desktop-only subtle glowing pointer follower */}
        <CustomCursor />

        {/* Vertical scroll progress bar on viewport edge */}
        <ScrollProgress />

        {/* Initial cinematic loading screen */}
        {!loaderComplete && <InitialLoader onComplete={() => setLoaderComplete(true)} />}

        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--bg-primary)',
          }}
        >
          <Navbar />

          <main style={{ flexGrow: 1 }}>
            <Suspense fallback={<div style={{ minHeight: '75vh' }} />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />

          <FloatingWhatsApp />

          <MobileBottomNav />
        </div>
      </LenisProvider>
    </Router>
  );
};

export default App;
