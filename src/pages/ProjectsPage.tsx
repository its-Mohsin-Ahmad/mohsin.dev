import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ProjectCard } from '../components/ProjectCard';
import { TextScramble } from '../components/TextScramble';
import { RevealParagraph, InlinePill } from '../components/RevealParagraph';
import { SEO, SITE_URL } from '../components/SEO';
import { ArrowRight, Compass } from 'lucide-react';

export const ProjectsPage: React.FC = () => {
  const { projects: liveProjects } = usePortfolioData();
  const activeProjects = liveProjects.length > 0 ? liveProjects : projectsData;
  const pageRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={pageRef} style={{ position: 'relative', overflowX: 'hidden' }}>
      <SEO
        title="Projects — Mohsin Ahmad | Web Applications & UI/UX Showcase"
        description="Explore Mohsin Ahmad's full stack web development projects including BE CAREFUL, SRMS, GTA Supercar Rental, LUNA, INFINITY, VICTORIA, TIME TO FLY, YOU CAN, PAYBACK, MONSTER ENERGIES, NOTESHARE, and PESHAWARS."
        path="/projects"
        image={`${SITE_URL}/assets/anime/projects.png`}
        structuredData={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
              ],
            },
            {
              '@type': 'ItemList',
              name: 'Mohsin Ahmad Portfolio Projects',
              itemListElement: projectsData.map((project, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'CreativeWork',
                  name: `${project.title} — ${project.subtitle}`,
                  description: project.description,
                  url: project.liveUrl,
                  author: { '@type': 'Person', name: 'Mohsin Ahmad' },
                },
              })),
            },
          ],
        }}
      />
      {/* =========================================================================
          SECTION 8.1 — PROJECTS HERO
          ========================================================================= */}
      <section
        style={{
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: 'calc(var(--header-height) + 1rem)',
          paddingBottom: '2.5rem',
          position: 'relative',
        }}
      >
        <div className="container">
          <div
            className="projects-hero-row"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.5rem',
            }}
          >
            {/* Top Label */}
            <div style={{ zIndex: 4 }}>
              <TextScramble
                text="// SELECTED WORK / 2026"
                style={{
                  color: 'var(--color-orange-primary)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  display: 'block',
                }}
              />
            </div>

            {/* 3D Layered Center Stage: 50vh Heading BEHIND Large Centered Picture */}
            <div
              className="hero-3d-stage"
              style={{
                position: 'relative',
                width: '100%',
                minHeight: 'clamp(360px, 54vh, 600px)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
              }}
            >
              {/* Background Layer (z-index: 1): 50vh Text */}
              <h1
                className="font-display hero-3d-title"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'min(56vh, 24vw)',
                  lineHeight: 0.96,
                  letterSpacing: '0.02em',
                  margin: 0,
                  zIndex: 1,
                  userSelect: 'none',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ color: 'var(--color-orange-primary)' }}>PROJECTS</span>
              </h1>

              {/* Foreground Layer (z-index: 3): Large Centered Character Art */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 3,
                  width: '100%',
                  maxWidth: '760px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  margin: '0 auto',
                }}
                className="projects-bust-wrap"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/anime/projects.png`}
                  alt="Mohsin Ahmad artwork"
                  className="hero-3d-img"
                  style={{
                    display: 'block',
                    width: 'auto',
                    maxWidth: '94vw',
                    height: 'clamp(360px, 54vh, 600px)',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    filter: 'drop-shadow(0 28px 55px rgba(0, 0, 0, 0.92)) drop-shadow(0 0 42px rgba(255, 90, 0, 0.45))',
                    borderRadius: '24px',
                  }}
                />
              </div>
            </div>

            {/* Bottom Subtitle & Gallery Controls */}
            <div style={{ maxWidth: '680px', zIndex: 4 }}>
              <RevealParagraph
                style={{
                  color: 'var(--text-secondary)',
                }}
              >
                A collection of ideas turned into <InlinePill variant="orange" icon="✦">real digital experiences.</InlinePill> Explore <InlinePill variant="blue" icon="⌘">12 live projects</InlinePill> crafted with modern UI and <InlinePill variant="light">clean code.</InlinePill>
              </RevealParagraph>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                  marginTop: '1.5rem',
                }}
              >
                <div
                  className="glass-panel"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.625rem',
                    padding: '0.45rem 1rem',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: 'var(--color-orange-primary)',
                    textTransform: 'uppercase',
                  }}
                >
                  <Compass size={16} />
                  <span>HOVER ANY CARD TO REVEAL DETAILS</span>
                </div>

                <div
                  className="glass-panel project-index-badge"
                  style={{
                    padding: '0.45rem 1rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.1rem',
                    color: '#FFF',
                  }}
                >
                  TOTAL <span style={{ color: 'var(--color-orange-primary)' }}>{String(activeProjects.length).padStart(2, '0')}</span> PROJECTS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8.4 — LEFTWARD AUTO-SCROLLING SQUARE PROJECT GALLERY
          ========================================================================= */}
      <section
        className="projects-gallery-section section-spacing"
        style={{
          position: 'relative',
          backgroundColor: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-default)',
          borderBottom: '1px solid var(--border-default)',
        }}
      >
        <div className="container">
          <div className="projects-auto-marquee">
            <div className="projects-auto-track">
              {[...activeProjects, ...activeProjects].map((project, idx) => (
                <ProjectCard key={`${project.id}-${idx}`} project={project} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8.7 — END OF GALLERY CTA
          ========================================================================= */}
      <section className="section-spacing" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="glass-panel" style={{ padding: '3.5rem 2rem', borderRadius: 'var(--radius-lg)' }}>
            <span
              style={{
                color: 'var(--color-orange-primary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.75rem',
              }}
            >
              // WHAT'S NEXT
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                lineHeight: 1,
                letterSpacing: '0.03em',
                marginBottom: '1.25rem',
              }}
            >
              LIKE WHAT YOU SEE? <span style={{ color: 'var(--color-orange-primary)' }}>LET'S TALK.</span>
            </h2>
            <RevealParagraph
              style={{
                color: 'var(--text-secondary)',
                marginBottom: '2rem',
              }}
            >
              Every project starts with a <InlinePill variant="lavender" icon="✦">conversation.</InlinePill> Let's turn your digital idea into a <InlinePill variant="orange">polished reality.</InlinePill>
            </RevealParagraph>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-primary">
                <span>GET IN TOUCH</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/skills" className="btn-secondary">
                <span>EXPLORE MY SKILLS</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Styles for Mobile Fallback */}
      <style>{`
        @media (max-width: 1024px) {
          .projects-gallery-section {
            padding: 2rem 0 !important;
          }
          .projects-track {
            display: grid !important;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)) !important;
            width: 100% !important;
            padding: 0 1.25rem !important;
            gap: 2rem !important;
          }
          .gallery-progress-bar-container {
            display: none !important;
          }
          .projects-hero-row {
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 2rem !important;
          }
          .projects-hero-row > div:first-child {
            max-width: 100% !important;
            flex: 1 1 100% !important;
          }
          .projects-bust-wrap {
            order: -1 !important;
            max-width: 420px !important;
            margin: 0 auto !important;
          }
          .project-index-badge {
            display: none !important;
          }
        }
        @media (min-width: 1025px) {
          .projects-hero-row {
            flex-wrap: nowrap !important;
          }
          .projects-bust-wrap {
            order: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};
