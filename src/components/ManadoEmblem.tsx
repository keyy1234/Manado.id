import React from "react";

interface ManadoEmblemProps {
  className?: string;
}

export function ManadoEmblem({ className = "w-10 h-10" }: ManadoEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lambang Portal Pemerintah Kota Manado"
    >
      {/* Shield base */}
      <path
        d="M32 4L54 12V30C54 45.2 44.5 55.6 32 60C19.5 55.6 10 45.2 10 30V12L32 4Z"
        fill="url(#manado_shield_bg)"
        stroke="#F59E0B"
        strokeWidth="2.5"
      />
      {/* Inner thin border */}
      <path
        d="M32 8.2L49.8 14.7V29.8C49.8 42.6 41.8 51.4 32 55.2C22.2 51.4 14.2 42.6 14.2 29.8V14.7L32 8.2Z"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
      />
      {/* Golden star (Ketuhanan / North Sulawesi star) */}
      <path
        d="M32 13L33.9 18.2L39.4 18.4L35 21.8L36.5 27L32 23.9L27.5 27L29 21.8L24.6 18.4L30.1 18.2L32 13Z"
        fill="#FBBF24"
      />
      {/* Silhouette of Manado Tua volcano */}
      <path
        d="M17 39L28.5 26.5C30.2 24.7 33.8 24.7 35.5 26.5L47 39H17Z"
        fill="url(#manado_volcano)"
        opacity="0.9"
      />
      {/* Three Pacific Ocean waves */}
      <path
        d="M16 41.5C20 39 24 44 28 41.5C32 39 36 44 40 41.5C43 39.7 45.5 40.5 48 41.5"
        stroke="#2DD4BF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M19 46.5C22.5 44.5 26 48.5 29.5 46.5C33 44.5 36.5 48.5 40 46.5C42 45.3 43.8 45.6 45 46.5"
        stroke="#38BDF8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 51C26.7 49.5 29.3 52.5 32 51C34.7 49.5 37.3 52.5 40 51"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="manado_shield_bg"
          x1="32"
          y1="4"
          x2="32"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0F2D52" />
          <stop offset="1" stopColor="#051426" />
        </linearGradient>
        <linearGradient
          id="manado_volcano"
          x1="32"
          y1="25"
          x2="32"
          y2="39"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#38BDF8" stopOpacity="0.45" />
          <stop offset="1" stopColor="#0D9488" stopOpacity="0.9" />
        </linearGradient>
      </defs>
    </svg>
  );
}
