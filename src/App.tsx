import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LenisProvider } from './context/LenisContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InitialLoader } from './components/InitialLoader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { MobileBottomNav } from './components/MobileBottomNav';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProtectedAdminRoute } from './components/admin/ProtectedAdminRoute';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const SkillsPage = lazy(() => import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })));

const AppShell: React.FC = () => {
  const [loaderComplete, setLoaderComplete] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#0F172A' }} />}>
        <Routes>
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedAdminRoute>
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </Suspense>
    );
  }

  return (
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
  );
};

export const App: React.FC = () => {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <AdminAuthProvider>
        <PortfolioDataProvider>
          <AppShell />
        </PortfolioDataProvider>
      </AdminAuthProvider>
    </Router>
  );
};

export default App;
