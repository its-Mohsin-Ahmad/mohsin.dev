import React from 'react';

interface SkillLogoProps {
  id: string;
  size?: number;
}

export const SkillLogo: React.FC<SkillLogoProps> = ({ id, size = 30 }) => {
  switch (id) {
    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="HTML5 logo">
          <path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
          <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
          <path
            fill="#EBEBEB"
            d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"
          />
          <path
            fill="#FFF"
            d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"
          />
        </svg>
      );

    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="CSS3 logo">
          <path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543z" />
          <path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354H64.001z" />
          <path
            fill="#FFF"
            d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114H64.001z"
          />
          <path
            fill="#EBEBEB"
            d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018z"
          />
          <path
            fill="#FFF"
            d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881z"
          />
          <path
            fill="#EBEBEB"
            d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711z"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="JavaScript logo">
          <rect width="120" height="120" x="4" y="4" rx="14" fill="#F7DF1E" />
          <path
            fill="#000"
            d="M71.9 97.6c2.8 4.6 6.4 8 12.8 8 5.4 0 8.8-2.7 8.8-6.4 0-4.5-3.5-6-9.5-8.6l-3.3-1.4c-9.4-4-15.7-9-15.7-19.6 0-9.7 7.4-17.2 19-17.2 8.3 0 14.2 2.9 18.5 10.4l-10.1 6.5c-2.2-4-4.6-5.6-8.4-5.6-3.8 0-6.2 2.4-6.2 5.6 0 3.9 2.4 5.5 8 7.9l3.3 1.4c11.1 4.7 17.3 9.6 17.3 20.5 0 11.7-9.2 18.1-21.5 18.1-12.1 0-19.9-5.8-23.7-13.3l11.2-6.3zm-37.3 1c2.1 3.7 4 6.8 8.6 6.8 4.4 0 7.2-1.7 7.2-8.4V54.2h13.4v43.1c0 13.1-7.7 19.1-18.9 19.1-10.1 0-16-5.2-19-11.5l8.7-6.3z"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Bootstrap logo">
          <defs>
            <linearGradient id="bs-grad" x1="16" y1="14" x2="112" y2="114" gradientUnits="userSpaceOnUse">
              <stop stopColor="#9013FE" />
              <stop offset="1" stopColor="#6610F2" />
            </linearGradient>
          </defs>
          <path
            fill="url(#bs-grad)"
            d="M14.5 29.8C14.1 20.3 21.5 12 31.3 12h65.4c9.8 0 17.2 8.3 16.8 17.8-.4 9.1.1 20.9 3.1 30.5 3 9.7 8 15.8 16.4 16.6v8.2c-8.4.8-13.4 6.9-16.4 16.6-3 9.6-3.5 21.4-3.1 30.5.4 9.5-7 17.8-16.8 17.8H31.3c-9.8 0-17.2-8.3-16.8-17.8.4-9.1-.1-20.9-3.1-30.5C8.4 92 3.4 85.9-5 85.1v-8.2C3.4 76.1 8.4 70 11.4 60.3c3-9.6 3.5-21.4 3.1-30.5z"
            transform="scale(0.86) translate(10, -4)"
          />
          <path
            fill="#FFF"
            d="M47 36h22.5c10.7 0 17.8 5.4 17.8 14.3 0 6.2-4.4 11.4-10.7 12.7v.3c8.5 1 13.8 6.4 13.8 14.1 0 10.2-7.8 16.6-20.3 16.6H47V36zm11.2 24.3h10.2c6 0 9.6-3 9.6-7.7 0-4.9-3.5-7.4-9.4-7.4H58.2v15.1zm0 24.5h11.3c6.5 0 10.3-3.1 10.3-8.4 0-5.2-3.9-8.1-10.5-8.1H58.2v16.5z"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Tailwind CSS logo">
          <path
            fill="#38BDF8"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M64 26c-17.1 0-27.7 8.5-32 25.6 6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.3 4.7 12.2 8.6C72.8 56.9 79.9 64 96 64c17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.3-4.7-12.2-8.6C87.2 33.1 80.1 26 64 26zM32 64C14.9 64 4.3 72.5 0 89.6c6.4-8.5 13.9-11.7 22.4-9.6 4.9 1.2 8.3 4.7 12.2 8.6C40.8 94.9 47.9 102 64 102c17.1 0 27.7-8.5 32-25.6-6.4 8.5-13.9 11.7-22.4 9.6-4.9-1.2-8.3-4.7-12.2-8.6C55.2 71.1 48.1 64 32 64z"
          />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="React logo">
          <circle cx="64" cy="64" r="10.5" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="5.5" fill="none">
            <ellipse cx="64" cy="64" rx="54" ry="20.5" />
            <ellipse cx="64" cy="64" rx="54" ry="20.5" transform="rotate(60 64 64)" />
            <ellipse cx="64" cy="64" rx="54" ry="20.5" transform="rotate(120 64 64)" />
          </g>
        </svg>
      );

    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Firebase logo">
          <path
            fill="#FFA000"
            d="M27.6 101.6L39 24.4c.5-3.4 4.9-4.4 6.8-1.5l12.4 22.7 31-30.2c2.5-2.4 6.7-.9 7.2 2.5l13.9 83.7-42.6 24.2c-2.6 1.5-5.8 1.5-8.4 0L27.6 101.6z"
          />
          <path
            fill="#F57F17"
            d="M27.6 101.6L74.5 54.6 58.2 45.6 39 24.4c-.9-2.8-5.1-2-5.7 1.1L27.6 101.6z"
          />
          <path
            fill="#FFCA28"
            d="M110.3 101.6L96.4 17.9c-.5-3.4-4.7-4.9-7.2-2.5L27.6 101.6l36.7 20.8c2.6 1.5 5.8 1.5 8.4 0l37.6-20.8z"
          />
        </svg>
      );

    case 'supabase':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Supabase logo">
          <defs>
            <linearGradient id="supa-grad" x1="54" y1="68" x2="98" y2="112" gradientUnits="userSpaceOnUse">
              <stop stopColor="#249361" />
              <stop offset="1" stopColor="#3ECF8E" />
            </linearGradient>
          </defs>
          <path
            fill="url(#supa-grad)"
            d="M73.5 117.7c-3 3.8-9.1 1.7-9.2-3.1l-1-63.7h47.7c8.6 0 13.4 9.9 8.1 16.7L73.5 117.7z"
          />
          <path
            fill="#3ECF8E"
            d="M54.5 10.3c3-3.8 9.1-1.7 9.2 3.1l.4 63.7H17c-8.6 0-13.4-9.9-8.1-16.7l45.6-50.1z"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="PostgreSQL logo">
          <path
            fill="#336791"
            d="M90.3 94.1c1.7-14.2 1.2-16.2 1.2-16.2 7.2-10.7 10.3-24.2 9.4-35.3-.9-11.2-6.8-20-16.1-23.7-6.9-2.8-15.4-3.1-22.2-1.1-5.1-2.6-11.5-3.4-17.8-2.2-10.8 2.1-19.1 10.7-20.8 22.8-1.9 13.6 2.8 30.8 11.7 41.9 0 0 .4 3.5-1.1 11.3-.8 4.4-1.8 9.5-.8 13.5 1 4.1 4.2 6.8 8.3 6.3 5.2-.6 8.3-4.6 9.8-9.6 1.2 1.1 2.7 1.8 4.4 2.1 4.1.7 8.4-.7 11.1-3.6 1.9 2.2 4.7 3.5 7.7 3.5 5.4 0 9.6-3.9 10.3-9.5.4-3.3-.2-6.9-1.1-10.2z"
          />
          <path
            stroke="#FFF"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M64.2 34.4c6.8-2.8 15.8-2.4 21.8 2.1 7.1 5.3 9.7 14.8 8.2 25.1-1.3 8.9-5.6 18.1-11.4 24.7M64.2 34.4c-5.8-3.6-14-4.1-20.5-1.3-7.6 3.3-12.5 11.3-13.2 20.6-.8 10.7 3.1 23.1 10.1 32.1M55.4 64.5c0 11.8-.3 24.4 1.6 34.8.9 4.8 3.6 8.2 7.5 8.2 4.3 0 6.8-3.6 7.4-8.3 1.4-11.1.8-23.3.8-34.7M63.8 34.4v29.5"
          />
          <circle cx="51.5" cy="49.5" r="3.2" fill="#FFF" />
          <circle cx="75.5" cy="49.5" r="3.2" fill="#FFF" />
          <path
            stroke="#FFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            d="M48.5 74.5c3.5 2.3 7.6 2.8 11.2 1.8m17.8-1.8c-3.5 2.3-7.6 2.8-11.2 1.8"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="TypeScript logo">
          <rect width="120" height="120" x="4" y="4" rx="14" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M27.5 64v10h16v45h12.5V74h16V64h-44.5zm63.2 44.5c2.6 1.5 6.4 2.7 10.6 2.7 5.2 0 8.1-2.1 8.1-5.2 0-3-2.2-4.6-8.4-6.9-8.8-3.1-13.9-7.6-13.9-15.1 0-9.1 7.6-15.9 19.3-15.9 5.9 0 10.2 1.3 13 2.8l-2.7 9.8c-2.1-1.1-5.5-2.3-10.1-2.3-4.6 0-7.2 2-7.2 4.6 0 3 2.7 4.4 9.1 6.8 9.2 3.4 13.4 8 13.4 15.5 0 9.4-7.1 16.4-20.6 16.4-6.1 0-11.6-1.5-14.6-3.4l4.1-9.7z"
          />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="GitHub logo">
          <path
            fill="#FFF"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M64 10C34.2 10 10 34.2 10 64c0 23.9 15.5 44.1 37 51.3 2.7.5 3.7-1.2 3.7-2.6 0-1.3 0-4.7-.1-9.2-15 3.3-18.2-7.2-18.2-7.2-2.5-6.2-6-7.9-6-7.9-4.9-3.3.4-3.3.4-3.3 5.4.4 8.3 5.6 8.3 5.6 4.8 8.2 12.6 5.9 15.7 4.5.5-3.5 1.9-5.9 3.4-7.2-12-1.4-24.6-6-24.6-26.7 0-5.9 2.1-10.7 5.6-14.5-.6-1.4-2.4-6.9.5-14.3 0 0 4.5-1.5 14.9 5.5 4.3-1.2 9-1.8 13.6-1.8s9.3.6 13.6 1.8c10.3-7 14.9-5.5 14.9-5.5 2.9 7.4 1.1 12.9.5 14.3 3.5 3.8 5.6 8.6 5.6 14.5 0 20.8-12.6 25.3-24.7 26.6 1.9 1.7 3.7 5 3.7 10.1 0 7.3-.1 13.2-.1 15 0 1.5 1 3.1 3.7 2.6C102.5 108.1 118 87.9 118 64c0-29.8-24.2-54-54-54z"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Vercel logo">
          <path fill="#FFF" d="M64 18L118 110H10L64 18z" />
        </svg>
      );

    case 'excel':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Microsoft Excel logo">
          <rect x="38" y="16" width="76" height="96" rx="8" fill="#185C37" />
          <path fill="#21A366" d="M38 16h38v24H38zM76 40h38v24H76z" />
          <path fill="#107C41" d="M38 40h38v24H38zM76 64h38v24H76z" />
          <path fill="#33C481" d="M76 16h38v24H76z" />
          <rect x="14" y="34" width="60" height="60" rx="8" fill="#107C41" />
          <path
            fill="#FFF"
            d="M31.5 49h9.2l7.1 12.1L55 49h8.8L52.6 64.2 64.5 80h-9.2l-7.6-12.7L40 80h-9l11.9-15.6L31.5 49z"
          />
        </svg>
      );

    case 'powerbi':
      return (
        <svg width={size} height={size} viewBox="0 0 128 128" fill="none" aria-label="Power BI logo">
          <rect x="74" y="16" width="28" height="96" rx="5" fill="#E6AD10" />
          <rect x="49" y="40" width="28" height="72" rx="5" fill="#F2C811" />
          <rect x="24" y="64" width="28" height="48" rx="5" fill="#F9E04B" />
        </svg>
      );

    default:
      return null;
  }
};
