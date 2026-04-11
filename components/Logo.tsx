import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = "", size = 40 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Abstract Supersonic Delta Wing */}
      <path
        d="M50 10L85 85L50 70L15 85L50 10Z"
        fill="currentColor"
      />
      {/* Negative Space Fuselage Detail */}
      <path
        d="M50 10V45"
        stroke="black"
        strokeWidth="4"
        strokeLinecap="round"
        className="dark:stroke-black"
      />
      {/* Subtle Speed/Motion Trail */}
      <path
        d="M50 80V95"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
