import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type PillVariant = 'blue' | 'lavender' | 'orange' | 'light' | 'emerald';

interface InlinePillProps {
  children: React.ReactNode;
  variant?: PillVariant;
  icon?: string;
}

const PILL_STYLES: Record<PillVariant, { bg: string; color: string; border: string }> = {
  blue: {
    bg: '#1D4ED8',
    color: '#FFFFFF',
    border: '1px solid rgba(96, 165, 250, 0.45)',
  },
  lavender: {
    bg: '#B4B9FF',
    color: '#0D0E14',
    border: '1px solid rgba(255, 255, 255, 0.35)',
  },
  orange: {
    bg: '#FF5A00',
    color: '#FFFFFF',
    border: '1px solid rgba(255, 154, 53, 0.5)',
  },
  light: {
    bg: '#F4F1EA',
    color: '#0B0B0D',
    border: '1px solid rgba(255, 255, 255, 0.5)',
  },
  emerald: {
    bg: '#10B981',
    color: '#050505',
    border: '1px solid rgba(52, 211, 153, 0.5)',
  },
};

export const InlinePill: React.FC<InlinePillProps> = ({
  children,
  variant = 'orange',
  icon,
}) => {
  const palette = PILL_STYLES[variant];

  return (
    <span
      className="inline-pill-badge"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.32em',
        padding: '0.08em 0.62em',
        borderRadius: '999px',
        backgroundColor: palette.bg,
        color: palette.color,
        border: palette.border,
        fontFamily: 'var(--font-body)',
        fontWeight: 500,
        fontSize: '0.92em',
        lineHeight: 1.35,
        verticalAlign: 'baseline',
        margin: '0 0.14em',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
        whiteSpace: 'nowrap',
      }}
    >
      {icon && (
        <span aria-hidden="true" style={{ fontSize: '0.92em', lineHeight: 1 }}>
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
};

interface RevealParagraphProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const RevealParagraph: React.FC<RevealParagraphProps> = ({
  children,
  className = '',
  style,
}) => {
  const pRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = pRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 24, clipPath: 'inset(0 0 22% 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );

      const pills = el.querySelectorAll('.inline-pill-badge');
      if (pills.length > 0) {
        gsap.fromTo(
          pills,
          { scale: 0.85, opacity: 0, y: 8 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.08,
            delay: 0.15,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, pRef);

    return () => ctx.revert();
  }, []);

  return (
    <p
      ref={pRef}
      className={className}
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(1.1rem, 1.65vw, 1.4rem)',
        lineHeight: 1.58,
        color: 'var(--text-primary)',
        fontWeight: 500,
        letterSpacing: '-0.02em',
        ...style,
      }}
    >
      {children}
    </p>
  );
};
