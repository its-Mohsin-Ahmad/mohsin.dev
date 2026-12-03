import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { skillsData } from '../data/skills';
import { contactInfo } from '../data/navigation';
import { ProjectCard } from '../components/ProjectCard';
import { TechCard } from '../components/TechCard';
import { GithubIcon } from '../components/GithubIcon';
import { LinkedInIcon } from '../components/SocialIcons';
import { BackgroundParticles } from '../components/BackgroundParticles';
import { TextScramble } from '../components/TextScramble';
import { RotatingText } from '../components/RotatingText';
import { Marquee } from '../components/Marquee';
import { HeroTicker } from '../components/HeroTicker';
import { RevealParagraph, InlinePill } from '../components/RevealParagraph';
import { SEO, SITE_URL } from '../components/SEO';
import { ArrowRight, MessageCircle, Mail, ChevronDown, Code, Zap, Layers, Download } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLImageElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // GSAP Hero Entrance Timeline with Masked Text Reveals
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-badge',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5, delay: 0.1 }
        )
          .fromTo(
            '.hero-label-wrap',
            { opacity: 0, x: -15 },
            { opacity: 1, x: 0, duration: 0.5 },
            '-=0.2'
          )
          .fromTo(
            '.hero-title-mask',
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.18, ease: 'power4.out' },
            '-=0.2'
          )
          .fromTo(
            '.hero-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6 },
            '-=0.4'
          )
          .fromTo(
            '.hero-cta-group',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6 },
            '-=0.4'
          )
          .fromTo(
            characterRef.current,
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
            0.2
          );

        // ScrollTrigger reveal for Introduction section
        if (introRef.current) {
          gsap.fromTo(
            introRef.current.querySelectorAll('.reveal-on-scroll'),
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: introRef.current,
                start: 'top 80%',
              },
            }
          );
        }

        // ScrollTrigger reveal for Featured Projects
        if (featuredRef.current) {
          gsap.fromTo(
            featuredRef.current.querySelectorAll('.featured-card-wrap'),
            { opacity: 0, y: 45, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: featuredRef.current,
                start: 'top 75%',
              },
            }
          );
        }
      }
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 3);

  return (
    <div ref={heroRef} style={{ position: 'relative', overflow: 'hidden' }}>
      <SEO
        title="Mohsin Ahmad — Frontend Web Developer & Software Engineering Student"
        description="Portfolio of Mohsin Ahmad — Software Engineering student at Islamia College Peshawar (CGPA 3.95) and Frontend Web Developer crafting modern, responsive React, JavaScript, and GSAP web experiences."
        path="/"
        image={`${SITE_URL}/assets/anime/home.png`}
        type="profile"
      />
      {/* =========================================================================
          SECTION 6.1 — CINEMATIC HERO WITH GLASSMORPHISM & PARTICLES
          ========================================================================= */}
      <section
        style={{
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          paddingTop: 'calc(var(--header-height) + 1.75rem)',
          paddingBottom: '2.5rem',
        }}
      >
        {/* Atmospheric Floating Embers / Sparks */}
        <BackgroundParticles />

        {/* Ambient Radial Lighting */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            right: '-10%',
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 90, 0, 0.18) 0%, rgba(255, 90, 0, 0.02) 60%, transparent 75%)',
            pointerEvents: 'none',
            zIndex: 0,
            filter: 'blur(60px)',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1.25rem',
            }}
          >
            {/* Top Status Badge & Label */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', zIndex: 4 }}>
              <div
                className="hero-badge"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.625rem',
                  padding: '0.4rem 0.95rem',
                  backgroundColor: 'rgba(17, 17, 20, 0.8)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '999px',
                  width: 'fit-content',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10B981',
                    boxShadow: '0 0 10px #10B981',
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--text-secondary)',
                  }}
                >
                  CURRENTLY AVAILABLE FOR WORK
                </span>
              </div>

              <div className="hero-label-wrap">
                <TextScramble
                  text="// CREATIVE DEVELOPER & DESIGNER"
                  style={{
                    color: 'var(--color-orange-primary)',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    display: 'block',
                  }}
                />
              </div>
            </div>

            {/* 3D Layered Center Stage: ~60vh Heading BEHIND Large Anchored Portrait */}
            <div
              className="hero-3d-stage"
              style={{
                position: 'relative',
                width: '100%',
                minHeight: 'clamp(360px, 54vh, 600px)',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                margin: '0.25rem 0 0',
              }}
            >
              {/* Background Layer (z-index: 1): Giant ~60vh Single-Line Text */}
              <h1
                className="hero-3d-title"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: 0,
                  lineHeight: 0.96,
                  textTransform: 'uppercase',
                  userSelect: 'none',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              >
                <span
                  className="text-mask-wrapper"
                  style={{
                    width: '100%',
                    overflow: 'visible',
                    padding: '0.02em 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    className="hero-title-mask font-display hero-3d-title-wrap"
                    style={{
                      display: 'inline-block',
                      whiteSpace: 'nowrap',
                      fontSize: 'min(60vh, 19.5vw)',
                      lineHeight: 0.92,
                      letterSpacing: '-0.01em',
                      textShadow: '0 0 55px rgba(255, 90, 0, 0.35)',
                    }}
                  >
                    <span style={{ color: 'var(--color-orange-primary)' }}>MOHSIN</span>{' '}
                    <span style={{ color: 'rgba(245, 245, 245, 0.95)' }}>AHMAD</span>
                  </span>
                </span>
              </h1>

              {/* Japanese Vertical Text Accent on Outer Edge */}
              <div
                className="japanese-vertical"
                style={{
                  position: 'absolute',
                  right: '0',
                  top: '12%',
                  zIndex: 2,
                  fontSize: '0.95rem',
                }}
              >
                うずまきナルト // NEVER GIVE UP
              </div>

              {/* Foreground Layer (z-index: 3): Large Anchored Centered Portrait */}
              <div
                className="hero-character-col"
                style={{
                  position: 'relative',
                  zIndex: 3,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'flex-end',
                  width: '100%',
                  maxWidth: '760px',
                }}
              >
                <img
                  ref={characterRef}
                  src={`${import.meta.env.BASE_URL}assets/anime/home.png`}
                  alt="Mohsin Ahmad portrait"
                  className="hero-3d-img"
                  style={{
                    display: 'block',
                    width: 'auto',
                    maxWidth: '94vw',
                    height: 'clamp(360px, 54vh, 600px)',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    filter: 'drop-shadow(0 28px 55px rgba(0, 0, 0, 0.92)) drop-shadow(0 0 42px rgba(255, 90, 0, 0.38))',
                  }}
                />
              </div>
            </div>

            {/* Crossed Orange & Off-White Infinite Scrolling Ribbon */}
            <HeroTicker />

            {/* Bottom Content: Role, Description, CTAs & Socials */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                position: 'relative',
                zIndex: 4,
                maxWidth: '720px',
              }}
            >
              <div style={{ marginTop: '-0.25rem' }}>
                <RotatingText />
              </div>

              <RevealParagraph
                className="hero-desc"
                style={{
                  fontSize: 'clamp(1.02rem, 1.45vw, 1.2rem)',
                  color: 'var(--text-secondary)',
                  maxWidth: '620px',
                  lineHeight: 1.7,
                }}
              >
                I'm Mohsin, a <InlinePill variant="blue" icon="⌘">web developer</InlinePill> who builds modern, responsive interfaces and <InlinePill variant="orange" icon="✦">interactive</InlinePill> digital experiences with <InlinePill variant="light">smooth motion.</InlinePill>
              </RevealParagraph>

              <div
                className="hero-cta-group"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginTop: '0.25rem',
                }}
              >
                <Link to="/projects" className="btn-primary">
                  <span>EXPLORE MY WORK</span>
                  <ArrowRight size={16} />
                </Link>

                <Link to="/contact" className="btn-secondary">
                  <span>CONTACT ME</span>
                </Link>

                <a
                  href={contactInfo.cvUrl}
                  download="Mohsin-Ahmad-CV.pdf"
                  className="btn-secondary"
                  style={{
                    backgroundColor: 'rgba(255, 90, 0, 0.08)',
                    borderColor: 'rgba(255, 90, 0, 0.4)',
                  }}
                >
                  <Download size={15} color="var(--color-orange-primary)" />
                  <span>DOWNLOAD CV</span>
                </a>
              </div>

              <div
                className="hero-badge"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                  marginTop: '0.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-heading)', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
                  CONNECT:
                </span>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none', fontSize: '0.8125rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-orange-primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none', fontSize: '0.8125rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-orange-primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={contactInfo.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.35rem', textDecoration: 'none', fontSize: '0.8125rem' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-orange-primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Scroll Indicator */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  marginTop: '0.75rem',
                }}
                onClick={() => {
                  const nextSec = document.getElementById('intro-section');
                  nextSec?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>SCROLL DOWN</span>
                <ChevronDown size={16} color="var(--color-orange-primary)" className="bounce-arrow" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6.2 — INTRODUCTION (MORE THAN JUST CODE)
          ========================================================================= */}
      <section
        id="intro-section"
        ref={introRef}
        className="section-spacing"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-default)',
          borderBottom: '1px solid var(--border-default)',
          position: 'relative',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
              gap: '3.5rem',
              alignItems: 'center',
            }}
            className="intro-grid"
          >
            {/* Left: Text Explanation */}
            <div>
              <span
                className="reveal-on-scroll"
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
                // PHILOSOPHY & VISION
              </span>

              <h2
                className="reveal-on-scroll font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                  lineHeight: 1,
                  letterSpacing: '0.03em',
                  marginBottom: '1.5rem',
                }}
              >
                MORE THAN <span style={{ color: 'var(--color-orange-primary)' }}>JUST CODE.</span>
              </h2>

              <RevealParagraph
                style={{
                  color: 'var(--text-secondary)',
                  marginBottom: '1.25rem',
                }}
              >
                To me, building websites isn't just about syntax—it's about orchestrating an <InlinePill variant="blue" icon="⌘">interactive story</InlinePill> that blends <InlinePill variant="lavender" icon="✦">visual aesthetics</InlinePill> with robust architecture, creating digital experiences that stay <InlinePill variant="orange">lightning-fast</InlinePill> across every screen.
              </RevealParagraph>

              <RevealParagraph
                style={{
                  fontSize: 'clamp(0.98rem, 1.35vw, 1.12rem)',
                  color: 'var(--text-muted)',
                  marginBottom: '2rem',
                }}
              >
                Whether it's component architecture with <InlinePill variant="blue">React & TypeScript</InlinePill>, styling with <InlinePill variant="lavender">Tailwind CSS</InlinePill>, backend data with <InlinePill variant="emerald">PostgreSQL</InlinePill>, or GSAP motion design, I obsess over details that <InlinePill variant="light">still ship.</InlinePill>
              </RevealParagraph>

              <div className="reveal-on-scroll" style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/about" className="btn-secondary">
                  <span>DISCOVER MY JOURNEY</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right: Glass 3D HUD Feature Blocks */}
            <div
              className="reveal-on-scroll"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
              }}
            >
              <div className="glass-hud" style={{ padding: '1.75rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <div style={{ padding: '0.6rem', borderRadius: '6px', backgroundColor: 'rgba(255, 90, 0, 0.12)', color: 'var(--color-orange-primary)' }}>
                    <Code size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>Clean Architecture</h4>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Scalable, reusable frontend code crafted with modern standards and maintainability.
                </p>
              </div>

              <div className="glass-hud" style={{ padding: '1.75rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <div style={{ padding: '0.6rem', borderRadius: '6px', backgroundColor: 'rgba(255, 90, 0, 0.12)', color: 'var(--color-orange-primary)' }}>
                    <Zap size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>Performance & Motion</h4>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Silky 60fps animations with GSAP and Lenis, engineered without bogging down devices.
                </p>
              </div>

              <div className="glass-hud" style={{ padding: '1.75rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <div style={{ padding: '0.6rem', borderRadius: '6px', backgroundColor: 'rgba(255, 90, 0, 0.12)', color: 'var(--color-orange-primary)' }}>
                    <Layers size={22} />
                  </div>
                  <h4 style={{ fontSize: '1.15rem', color: 'var(--text-primary)' }}>Cross-Platform Fidelity</h4>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Responsive layouts tested thoroughly from 320px ultra-compact mobile up to 4K displays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SCROLLING MARQUEE STRIP
          ========================================================================= */}
      <Marquee items={['DESIGN', 'DEVELOP', 'CREATE', 'EXPLORE', 'INNOVATE', 'ANIMATE']} speed={24} />

      {/* =========================================================================
          SECTION 6.3 — FEATURED PROJECTS (WITH 3D TILT CARDS)
          ========================================================================= */}
      <section ref={featuredRef} className="section-spacing">
        <div className="container">
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            <div>
              <span
                style={{
                  color: 'var(--color-orange-primary)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '0.5rem',
                }}
              >
                // PORTFOLIO HIGHLIGHTS
              </span>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                  lineHeight: 1,
                  letterSpacing: '0.03em',
                }}
              >
                SELECTED <span style={{ color: 'var(--color-orange-primary)' }}>WORK</span>
              </h2>
            </div>

            <Link to="/projects" className="btn-secondary">
              <span>VIEW ALL PROJECTS</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Featured Cards Grid with 3D Tilt */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2.25rem',
            }}
          >
            {featuredProjects.map((project) => (
              <div key={project.id} className="featured-card-wrap">
                <ProjectCard project={project} layout="grid" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6.4 — TECHNOLOGY PREVIEW
          ========================================================================= */}
      <section
        className="section-spacing"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-default)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
              marginBottom: '3rem',
            }}
          >
            <div>
              <span
                style={{
                  color: 'var(--color-orange-primary)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '0.5rem',
                }}
              >
                // CORE STACK
              </span>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                  lineHeight: 1,
                  letterSpacing: '0.03em',
                }}
              >
                TOOLS OF <span style={{ color: 'var(--color-orange-primary)' }}>MY TRADE</span>
              </h2>
            </div>

            <Link to="/skills" className="btn-secondary">
              <span>EXPLORE ALL SKILLS</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="skills-auto-marquee">
            <div className="skills-auto-track">
              {[...skillsData, ...skillsData].map((skill, idx) => (
                <TechCard key={`${skill.id}-${idx}`} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6.5 — CONTACT CTA
          ========================================================================= */}
      <section
        className="section-spacing"
        style={{
          position: 'relative',
          borderTop: '1px solid var(--border-default)',
          background: 'linear-gradient(180deg, var(--bg-primary) 0%, #0E0E14 100%)',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '850px' }}>
          <div
            className="glass-panel"
            style={{
              padding: 'clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 4vw, 3rem)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <span
              style={{
                color: 'var(--color-orange-primary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1rem',
              }}
            >
              // READY FOR COLLABORATION
            </span>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                lineHeight: 1,
                letterSpacing: '0.03em',
                marginBottom: '1.25rem',
              }}
            >
              HAVE AN IDEA? <span style={{ color: 'var(--color-orange-primary)' }}>LET'S BUILD IT.</span>
            </h2>

            <RevealParagraph
              style={{
                color: 'var(--text-secondary)',
                marginBottom: '2.5rem',
              }}
            >
              Whether you need a cutting-edge <InlinePill variant="blue" icon="⌘">web application</InlinePill>, an interactive showcase, or a sleek <InlinePill variant="orange" icon="✦">responsive overhaul</InlinePill>, I'm ready to bring your <InlinePill variant="light">vision to life.</InlinePill>
            </RevealParagraph>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '1.25rem',
              }}
            >
              <a
                href={contactInfo.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={18} />
                <span>CHAT ON WHATSAPP</span>
              </a>

              <a
                href={contactInfo.email.url}
                className="btn-secondary"
              >
                <Mail size={18} color="var(--color-orange-primary)" />
                <span>SEND AN EMAIL</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive layout styles */}
      <style>{`
        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
        .bounce-arrow {
          animation: bounceDown 1.8s infinite ease-in-out;
        }
        @media (max-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            text-align: left;
          }
          .hero-character-col {
            order: -1;
            max-width: 420px;
            margin: 0 auto;
          }
          .intro-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
