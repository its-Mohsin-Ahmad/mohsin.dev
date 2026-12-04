import React from 'react';
import { contactInfo } from '../data/navigation';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={contactInfo.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mohsin Ahmad on WhatsApp"
      className="floating-whatsapp-btn"
    >
      {/* Organic liquid-glass outer fluid shell */}
      <span className="whatsapp-fluid-shell" aria-hidden="true" />
      <span className="whatsapp-fluid-rim" aria-hidden="true" />

      {/* Inner authentic WhatsApp green circle + icon */}
      <span className="whatsapp-core-badge">
        <svg
          width="30"
          height="30"
          viewBox="0 0 128 128"
          fill="none"
          aria-hidden="true"
        >
          <path
            fill="#FFFFFF"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M64.02 18C38.64 18 18 38.62 18 63.98c0 10.05 3.24 19.37 8.75 26.94L21.02 110l19.72-5.61A45.77 45.77 0 0 0 64.02 110C89.4 110 110 89.38 110 63.98 110 38.62 89.4 18 64.02 18Zm0 83.27a37.3 37.3 0 0 1-19.04-5.21l-1.36-.81-11.7 3.33 3.38-11.42-.88-1.4A37.14 37.14 0 0 1 26.73 64c0-20.55 16.73-37.27 37.29-37.27 20.55 0 37.27 16.72 37.27 37.27 0 20.56-16.72 37.27-37.27 37.27Zm20.45-27.9c-1.12-.56-6.63-3.27-7.66-3.65-1.02-.37-1.77-.56-2.51.56-.75 1.12-2.89 3.65-3.54 4.39-.65.75-1.31.84-2.43.28-1.12-.56-4.73-1.74-9.01-5.56-3.33-2.97-5.58-6.64-6.23-7.76-.65-1.12-.07-1.73.49-2.29.5-.5 1.12-1.31 1.68-1.96.56-.65.75-1.12 1.12-1.87.37-.75.19-1.4-.09-1.96-.28-.56-2.51-6.06-3.45-8.3-.9-2.18-1.83-1.88-2.51-1.92-.65-.03-1.4-.04-2.14-.04-.75 0-1.96.28-2.98 1.4-1.03 1.12-3.92 3.83-3.92 9.33 0 5.5 4.01 10.82 4.57 11.57.56.75 7.89 12.05 19.12 16.9 2.67 1.15 4.76 1.84 6.38 2.35 2.68.85 5.12.73 7.05.44 2.15-.32 6.63-2.71 7.56-5.33.93-2.61.93-4.85.65-5.32-.28-.47-1.02-.75-2.14-1.31Z"
          />
        </svg>
      </span>
    </a>
  );
};
