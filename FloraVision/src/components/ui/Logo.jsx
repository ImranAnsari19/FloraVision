import React from 'react';

export default function Logo({ className = '', iconSize = 'h-10 w-10', textSize = 'text-2xl', textColor = 'text-white' }) {
  return (
    <div className={`flex items-center gap-3 shrink-0 ${className}`}>
      {/* Custom Plant SVG Icon matching Figma */}
      <svg className={iconSize} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(0, -3)">
          {/* Back Leaves */}
          {/* Far Left Leaf */}
          <path d="M12 24C10 21 8 16 11 12C14 8 18 12 18 16C18 20 16 23 12 24Z" fill="#4c8c53" />
          <path d="M12 24C11 20 11 16 14 12C17 8 18 12 18 16C18 18 17 21 12 24Z" fill="#64a66b" />

          {/* Far Right Leaf */}
          <path d="M28 24C30 21 32 16 29 12C26 8 22 12 22 16C22 20 24 23 28 24Z" fill="#64a66b" />
          <path d="M28 24C29 20 29 16 26 12C23 8 22 12 22 16C22 18 23 21 28 24Z" fill="#8ed495" />

          {/* Middle Left Leaf */}
          <path d="M15 25C12 23 9 17 13 11C17 5 20 11 20 16C20 21 18 24 15 25Z" fill="#5a9961" />
          <path d="M15 25C13.5 22.5 13 17 16.5 11C20 5 20 11 20 16C20 19.5 18.5 23 15 25Z" fill="#74B87C" />

          {/* Middle Right Leaf */}
          <path d="M25 25C28 23 31 17 27 11C23 5 20 11 20 16C20 21 22 24 25 25Z" fill="#74B87C" />
          <path d="M25 25C26.5 22.5 27 17 23.5 11C20 5 20 11 20 16C20 19.5 21.5 23 25 25Z" fill="#8FD598" />

          {/* Center Leaf */}
          <path d="M20 26C17.5 23 15.5 15 20 7C24.5 15 22.5 23 20 26Z" fill="#64a66b" />
          <path d="M20 26C18.75 23 17.75 15 20 7V26Z" fill="#8ed495" />

          {/* Pot Rim */}
          <rect x="11" y="24" width="18" height="4" rx="2" fill="#fbb36b" />
          
          {/* Pot Body */}
          <path d="M13 28L14.5 36.5C14.7 37.8 15.8 38.7 17.1 38.7H22.9C24.2 38.7 25.3 37.8 25.5 36.5L27 28H13Z" fill="#e88d43" />
          
          {/* Pot Inner Shadow */}
          <path d="M13 28H27L26.65 30H13.35L13 28Z" fill="#d1742a" opacity="0.3" />
        </g>
      </svg>

      {/* Brand Text */}
      <span className={`font-sans font-bold tracking-tight ${textSize} ${textColor}`}>
        FloraVision.
      </span>
    </div>
  );
}
