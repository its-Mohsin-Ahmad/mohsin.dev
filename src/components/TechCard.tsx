import React, { useRef } from 'react';
import type { Skill } from '../data/skills';
import { SkillLogo } from './SkillLogos';
import gsap from 'gsap';

interface TechCardProps {
  skill: Skill & { iconUrl?: string };
}

export const TechCard: React.FC<TechCardProps> = ({ skill }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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
        perspective: '1000px',
        flex: '0 0 auto',
        width: 'clamp(220px, 24vw, 268px)',
        aspectRatio: '1 / 1',
        scrollSnapAlign: 'start',
      }}
    >
      <div
        ref={cardRef}
        tabIndex={0}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="card-3d-wrapper glass-hud tech-skill-card skill-square-card"
        style={{
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          width: '100%',
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'rgba(16, 16, 22, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 10px 28px -8px rgba(0, 0, 0, 0.55)',
          outline: 'none',
        }}
      >
        {/* Subtle Glare Reflection */}
        <div ref={glareRef} className="glass-glare" />

        {/* Large Brand Logo */}
        <div
          className="skill-square-logo"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            filter: `drop-shadow(0 10px 24px ${skill.iconColor}40)`,
          }}
        >
          {skill.iconUrl ? (
            <img
              src={skill.iconUrl}
              alt={`${skill.name} logo`}
              style={{ width: '76px', height: '76px', objectFit: 'contain' }}
            />
          ) : (
            <SkillLogo id={skill.id} size={76} />
          )}
        </div>

        {/* Skill Name */}
        <h3
          className="skill-square-name"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '0.02em',
            margin: 0,
          }}
        >
          {skill.name}
        </h3>

        {/* Hover Text Reveal Layer */}
        <div className="skill-square-reveal">
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            {skill.description}
          </p>
        </div>
      </div>
    </div>
  );
};
