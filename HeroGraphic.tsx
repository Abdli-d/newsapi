export default function HeroGraphic() {
  return (
    <svg
      viewBox="0 0 480 360"
      className="h-auto w-full"
      role="img"
      aria-label="Illustration of a globe sending headlines to article cards"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#173E5F" />
          <stop offset="1" stopColor="#0F2A43" />
        </linearGradient>
      </defs>
      <rect width="480" height="360" rx="24" fill="url(#sky)" />

      {/* signal rings */}
      <g fill="none" stroke="#F59E0B" strokeWidth="2" opacity="0.5">
        <circle cx="150" cy="180" r="110" />
        <circle cx="150" cy="180" r="140" opacity="0.5" />
        <circle cx="150" cy="180" r="170" opacity="0.25" />
      </g>

      {/* globe */}
      <circle cx="150" cy="180" r="80" fill="#2B6C9B" />
      <g fill="none" stroke="#BFD9EC" strokeWidth="2" opacity="0.8">
        <ellipse cx="150" cy="180" rx="80" ry="30" />
        <ellipse cx="150" cy="180" rx="35" ry="80" />
        <path d="M70 180h160M150 100v160" />
      </g>
      <path d="M100 150c15-14 35-10 40 4s-10 20-22 18-30-8-18-22Z" fill="#7FB77E" />
      <path d="M165 200c14-6 32 4 30 20s-22 22-32 12-8-26 2-32Z" fill="#7FB77E" />

      {/* connecting line */}
      <path d="M230 180h40" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 6" strokeLinecap="round" />

      {/* stacked article cards */}
      <g>
        <rect x="290" y="62" width="150" height="86" rx="10" fill="#F4F7FA" opacity="0.45" />
        <rect x="280" y="136" width="170" height="92" rx="10" fill="#F4F7FA" opacity="0.7" />
        <g>
          <rect x="270" y="212" width="190" height="100" rx="12" fill="#F4F7FA" />
          <rect x="282" y="224" width="52" height="40" rx="6" fill="#BFD3E3" />
          <circle cx="298" cy="238" r="5" fill="#F59E0B" />
          <path d="M282 264l16-14 12 10 10-8 14 12Z" fill="#7C93A8" />
          <rect x="344" y="226" width="102" height="8" rx="4" fill="#0F2A43" />
          <rect x="344" y="242" width="80" height="6" rx="3" fill="#7C93A8" />
          <rect x="282" y="276" width="156" height="6" rx="3" fill="#BFD3E3" />
          <rect x="282" y="290" width="110" height="6" rx="3" fill="#BFD3E3" />
        </g>
      </g>

      {/* live badge */}
      <g transform="translate(24 24)">
        <rect width="64" height="26" rx="13" fill="#F59E0B" />
        <circle cx="16" cy="13" r="4" fill="#0F2A43" />
        <text x="26" y="18" fontSize="13" fontWeight="700" fill="#0F2A43" fontFamily="system-ui, sans-serif">LIVE</text>
      </g>
    </svg>
  );
}
