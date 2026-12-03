import React, { useEffect, useRef } from 'react';
import { skillsData } from '../data/skills';
import { TechCard } from '../components/TechCard';
import { TextScramble } from '../components/TextScramble';
import { SEO, SITE_URL } from '../components/SEO';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const SkillsPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        '.skills-hero-elem',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out' }
      );

      // Tech Cards staggered entrance with subtle 3D rotation
      gsap.fromTo(
        '.skills-grid-item',
        { opacity: 0, y: 45, rotateX: 8, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.skills-grid-container',
            start: 'top 85%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative', overflow: 'hidden' }}>
      <SEO
        title="Skills & Tech Stack — Mohsin Ahmad | React, Tailwind, PostgreSQL & Supabase"
        description="Technical skills of Mohsin Ahmad: HTML5, CSS3, JavaScript, Bootstrap, Tailwind CSS, React, Firebase, Supabase, PostgreSQL, and Power BI."
        path="/skills"
        image={`${SITE_URL}/assets/anime/skills.png`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Skills', item: `${SITE_URL}/skills` },
          ],
        }}
      />
      {/* =========================================================================
          SECTION 9.1 — SKILLS HERO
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
            className="skills-hero-row"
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
                text="// MY SKILLS"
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
                className="skills-hero-elem font-display hero-3d-title"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'min(56vh, 30vw)',
                  lineHeight: 0.96,
                  letterSpacing: '0.02em',
                  margin: 0,
                  color: 'var(--color-orange-primary)',
                  textShadow: '0 0 55px rgba(255, 90, 0, 0.4)',
                  zIndex: 1,
                  userSelect: 'none',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                SKILLS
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
                className="skills-bust-wrap"
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-8px',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    color: 'var(--color-orange-primary)',
                    letterSpacing: '0.15em',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    zIndex: 4,
                  }}
                >
                  BETTER TOOLS // BIGGER DREAMS
                </div>
                <img
                  src={`${import.meta.env.BASE_URL}assets/anime/skills.png`}
                  alt="Mohsin Ahmad skills artwork"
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

            {/* Bottom Content */}
            <div className="skills-hero-elem" style={{ maxWidth: '660px', zIndex: 4 }}>
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: 'var(--color-orange-bright)',
                  textTransform: 'uppercase',
                  marginBottom: '0.75rem',
                }}
              >
                TOOLS I USE TO TURN IDEAS INTO BEAUTIFUL DIGITAL EXPERIENCES.
              </p>
              <p
                style={{
                  fontSize: '1rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                }}
              >
                I work with modern technologies to build fast, responsive, and scalable web applications. Here are the 9 core tools and technologies I use to bring ideas to life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9.2 & 9.3 — SKILL GRID (8 3D GLASS TECHNOLOGIES)
          ========================================================================= */}
      <section
        className="section-spacing"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-default)',
          borderBottom: '1px solid var(--border-default)',
        }}
      >
        <div className="container">
          <div
            className="skills-grid-container skills-slip-track"
            data-lenis-prevent
          >
            {skillsData.map((skill) => (
              <div key={skill.id} className="skills-grid-item" style={{ flex: '0 0 auto' }}>
                <TechCard skill={skill} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9.5 — ALWAYS LEARNING (GLASS HUD)
          ========================================================================= */}
      <section className="section-spacing" style={{ position: 'relative' }}>
        <div className="container">
          <div
            className="glass-hud"
            style={{
              padding: '3rem 2.5rem',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem',
            }}
          >
            <div style={{ maxWidth: '600px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    color: 'var(--color-orange-primary)',
                  }}
                >
                  08
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: 'var(--text-primary)',
                  }}
                >
                  ALWAYS LEARNING
                </h3>
              </div>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                }}
              >
                New tools. Better solutions. A never-ending journey. Technology evolves rapidly, and I continuously refine my skills to build at the absolute highest standard.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/projects" className="btn-primary">
                <span>VIEW IMPLEMENTATIONS</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 820px) {
          .skills-hero-row {
            flex-wrap: wrap !important;
            justify-content: center !important;
            gap: 2rem !important;
          }
          .skills-hero-row > div:first-child {
            max-width: 100% !important;
            flex: 1 1 100% !important;
          }
          .skills-bust-wrap {
            order: -1 !important;
            max-width: 420px !important;
            margin: 0 auto !important;
          }
        }
        @media (min-width: 821px) {
          .skills-hero-row {
            flex-wrap: nowrap !important;
          }
          .skills-bust-wrap {
            order: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};
