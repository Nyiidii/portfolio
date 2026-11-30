import React from 'react';

export default function Monogram({ className = 'w-10 h-10', inverted = false }) {
  const stroke = inverted ? '#ffffff' : '#111111';
  const bg = inverted ? '#111111' : '#f4f1ea';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" fill={bg} stroke={stroke} strokeWidth="3.5" />
      <path
        d="M21 44V20L43 44V20"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line x1="15" y1="32" x2="49" y2="32" stroke={stroke} strokeWidth="2.5" />
    </svg>
  );
}
