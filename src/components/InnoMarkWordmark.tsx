import React from 'react';

interface InnoMarkWordmarkProps {
  variant?: 'dark-bg' | 'light-bg' | 'white';
  className?: string;
}

/**
 * Renders the InnoMark wordmark with the upward diagonal arrow on the "k",
 * matching the brand logo in Artboard 1, 1 copy, and 1 copy 2.
 */
export const InnoMarkWordmark: React.FC<InnoMarkWordmarkProps> = ({
  variant = 'dark-bg',
  className = '',
}) => {
  const innoColor = variant === 'light-bg' ? '#111111' : '#FFFFFF';
  const markColor = variant === 'white' ? '#FFFFFF' : '#F06423';

  return (
    <svg
      viewBox="0 0 720 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="InnoMark"
    >
      <text
        x="0"
        y="148"
        fontFamily="Urbanist, Poppins, sans-serif"
        fontWeight="700"
        fontSize="168"
        letterSpacing="-6"
        fill={innoColor}
      >
        Inno
        <tspan fill={markColor}>Mar</tspan>
      </text>
      {/* Custom "k" with upward arrow */}
      <g fill={markColor} transform="translate(595, 22)">
        {/* Vertical stem of k */}
        <rect x="0" y="0" width="26" height="126" rx="2" />
        {/* Lower leg of k */}
        <polygon points="26,76 48,60 96,126 68,126" />
        {/* Upper diagonal arrow shaft + arrowhead */}
        <polygon points="22,82 88,16 104,32 38,98" />
        <polygon points="68,6 116,2 112,50" />
      </g>
    </svg>
  );
};
