import React from 'react';

interface MarqueeProps {
  items?: string[];
  speed?: number; // seconds per cycle
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  items = ['DESIGN', 'DEVELOP', 'CREATE', 'EXPLORE', 'INNOVATE', 'ANIMATE'],
  speed = 22,
  className = '',
}) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`marquee-strip ${className}`}
      style={{
        position: 'relative',
        width: '100vw',
        marginLeft: 'calc(50% - 50vw)',
        padding: '0.75rem 0',
        overflow: 'hidden',
        userSelect: 'none',
        zIndex: 2,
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
          height: '50px',
          backgroundColor: '#F4F1EA',
          transform: 'translateY(-50%) rotate(1.5deg)',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
          zIndex: 1,
        }}
      />

      {/* Front Orange Scrolling Strip (Moving Towards Right Side) */}
      <div
        style={{
          position: 'relative',
          width: '104%',
          marginLeft: '-2%',
          background: 'linear-gradient(90deg, #FF5A00 0%, #FF781F 50%, #FF5A00 100%)',
          color: '#08080A',
          padding: '0.85rem 0',
          boxShadow: '0 8px 28px rgba(255, 90, 0, 0.35)',
          transform: 'rotate(-0.45deg)',
          overflow: 'hidden',
          zIndex: 2,
        }}
      >
        <div
          className="marquee-track"
          style={{
            display: 'flex',
            alignItems: 'center',
            width: 'max-content',
            whiteSpace: 'nowrap',
            animation: `marqueeLoopRight ${speed}s linear infinite`,
            willChange: 'transform',
          }}
        >
          {repeated.map((item, idx) => (
            <div
              key={idx}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '1.75rem',
                paddingRight: '1.75rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.6vw, 1.9rem)',
                letterSpacing: '0.06em',
                color: '#08080A',
              }}
            >
              <span>{item}</span>
              <span
                aria-hidden="true"
                style={{
                  fontSize: '1.25rem',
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
        @keyframes marqueeLoopRight {
          0% {
            transform: translateX(-25%);
          }
          100% {
            transform: translateX(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};
