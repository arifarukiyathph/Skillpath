import React, { useId } from 'react';

interface SkillPathLogoProps {
  onClick?: () => void;
}

export const SkillPathLogo: React.FC<SkillPathLogoProps> = ({ onClick }) => {
  const gradId = useId();

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded-md cursor-pointer whitespace-nowrap shrink-0"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="28" x2="28" y2="5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4FDBC8" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <path
          d="M8.5 24.5C20 28.5 25 22.5 17 17.5C9 12.5 15 10.5 25.5 6"
          stroke={`url(#${gradId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M20 5L26 5.8L23.8 11.2"
          stroke={`url(#${gradId})`}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-headline font-bold text-title-lg text-dark-on-surface">SkillPath</span>
    </button>
  );
};
