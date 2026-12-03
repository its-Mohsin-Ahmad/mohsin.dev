import React, { useRef } from 'react';
import type { Project } from '../data/projects';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

interface ProjectCardProps {
  project: Project;
  layout?: 'horizontal' | 'grid' | 'featured';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card || window.innerWidth < 1024) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    gsap.to(card, {
      rotateX,
      rotateY,
      transformPerspective: 1000,
      duration: 0.35,
      ease: 'power1.out',
    });

    if (glareRef.current) {
      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;
      glareRef.current.style.setProperty('--mouse-x', `${xPercent}%`);
      glareRef.current.style.setProperty('--mouse-y', `${yPercent}%`);
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  return (
    <div
      style={{
        perspective: '1200px',
        flex: '0 0 auto',
        width: 'clamp(270px, 25vw, 330px)',
        aspectRatio: '1 / 1',
      }}
    >
      <a
        ref={cardRef}
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="card-3d-wrapper glass-hud project-card project-square-card"
        style={{
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          width: '100%',
          height: '100%',
          position: 'relative',
          backgroundColor: '#0A0A0D',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 16px 40px -10px rgba(0, 0, 0, 0.7)',
          textDecoration: 'none',
        }}
      >
        {/* Full-Bleed Project Picture */}
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          className="project-thumb-img"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease',
            zIndex: 0,
          }}
        />

        {/* Dark Bottom Gradient Scrim for Crisp Title Legibility */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(6, 6, 9, 0.96) 0%, rgba(6, 6, 9, 0.55) 42%, rgba(6, 6, 9, 0.08) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Soft Glare Highlight */}
        <div ref={glareRef} className="glass-glare" />

        {/* Liquid Fill Glass Hover Wave Overlay */}
        <div className="project-liquid-glass" aria-hidden="true" />

        {/* Bottom Text Layer: Name by default + Text Reveal on Hover */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            padding: '1.5rem',
            width: '100%',
          }}
        >
          <h3
            className="project-square-name"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.35rem',
              fontWeight: 700,
              letterSpacing: '0.03em',
              color: 'var(--text-primary)',
              margin: 0,
            }}
          >
            {project.title}
          </h3>

          <div className="project-square-reveal">
            <p
              style={{
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.5,
                margin: '0 0 0.65rem 0',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {project.description}
            </p>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-orange-primary)',
              }}
            >
              <span>VIEW PROJECT</span>
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </a>
    </div>
  );
};
