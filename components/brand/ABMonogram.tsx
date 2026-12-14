import React from "react";

interface ABMonogramProps {
  className?: string;
  size?: number;
  title?: string;
}

/**
 * Original architectural AB monogram: precision chamfered frame enclosing
 * interlocking A and B planes with a cyan datum node at the structural bridge.
 */
export function ABMonogram({
  className = "",
  size = 36,
  title = "Arnav Bhat monogram",
}: ABMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {/* Chamfered architectural outer frame */}
      <polygon
        points="16,4 48,4 60,16 60,48 48,60 16,60 4,48 4,16"
        fill="#080D16"
        stroke="#263449"
        strokeWidth="2.2"
      />
      {/* Subtle inner coordinate hairlines */}
      <line
        x1="32"
        y1="8"
        x2="32"
        y2="56"
        stroke="#263449"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      {/* Architectural 'A' left-center structural plane */}
      <path
        d="M14 47L26.5 17H31L31 47"
        stroke="#F8FAFC"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line
        x1="18.5"
        y1="36.5"
        x2="31"
        y2="36.5"
        stroke="#67E8F9"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
      {/* Architectural 'B' right interlocking bays */}
      <path
        d="M35 17H44.5C48.5 17 51 19.5 51 23.2C51 26.8 48.5 29.5 44.5 29.5H35V17Z"
        stroke="#CBD5E1"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      <path
        d="M35 32.5H45.5C49.6 32.5 52 35.3 52 39.5C52 43.7 49.4 47 45 47H35V32.5Z"
        stroke="#F8FAFC"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      {/* Cyan intelligence datum node */}
      <rect x="29.5" y="29.5" width="5" height="5" fill="#22D3EE" />
    </svg>
  );
}
