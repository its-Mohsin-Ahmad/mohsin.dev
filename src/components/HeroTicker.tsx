import React from 'react';

interface HeroTickerProps {
  items?: string[];
  speed?: number;
}

const DEFAULT_ITEMS = [
  'Full Stack Developer',
  'UI/UX Designer',
  'Full Stack Engineer',
  'React & TypeScript',
  'Business Intelligence',
  'Power BI',
  'Dashboard Design',
  'Web Animations',
];

export const HeroTicker: React.FC<HeroTickerProps> = ({
  items = DEFAULT_ITEMS,
  speed = 24,
}) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="hero-ticker-wrap"
      style={{
        position: 'relative',
        width: '100vw',
        marginLeft: 'calc(50% - 50vw)',
        marginTop: '-2.25rem',
        padding: '0.35rem 0',
        overflow: 'hidden',
        userSelect: 'none',
        zIndex: 5,
      }}
    >
      {/* Back Tilted Off-White Strip */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-4%',
          right: '-4%',
          top: '50%',
          height: '46px',
          backgroundColor: '#F4F1EA',
          transform: 'translateY(-50%) rotate(-1.5deg)',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
          zIndex: 1,
        }}
      />

      {/* Front Orange Scrolling Strip */}
      <div
        style={{
          position: 'relative',
          width: '104%',
          marginLeft: '-2%',
          background: 'linear-gradient(90deg, #FF5A00 0%, #FF781F 50%, #FF5A00 100%)',
          color: '#08080A',
          padding: '0.72rem 0',
          boxShadow: '0 8px 28px rgba(255, 90, 0, 0.35)',
          transform: 'rotate(0.45deg)',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        <div
          className="hero-ticker-track"
          style={{
            display: 'flex',
            alignItems: 'center',
            width: 'max-content',
            whiteSpace: 'nowrap',
            animation: `heroTickerLoop ${speed}s linear infinite`,
            willChange: 'transform',
          }}
        >
          {repeated.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1.5rem',
                paddingRight: '1.5rem',
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
                fontWeight: 700,
                letterSpacing: '0.03em',
                color: '#08080A',
              }}
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                style={{
                  fontSize: '1.1rem',
                  lineHeight: 1,
                  color: '#08080A',
                  opacity: 0.85,
                }}
              >
                ✵
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes heroTickerLoop {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-25%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-ticker-track {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};
