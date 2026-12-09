export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#0F2A43" />
      {/* folded sheet */}
      <path d="M13 12h17l7 7v17a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V14a2 2 0 0 1 2-2Z" fill="#F4F7FA" />
      <path d="M30 12v5a2 2 0 0 0 2 2h5" fill="#BFD3E3" />
      {/* headline lines */}
      <rect x="15" y="22" width="14" height="3" rx="1.5" fill="#0F2A43" />
      <rect x="15" y="28" width="18" height="2" rx="1" fill="#7C93A8" />
      <rect x="15" y="32" width="12" height="2" rx="1" fill="#7C93A8" />
      {/* live signal dot */}
      <circle cx="38" cy="10" r="5" fill="#F59E0B" />
      <circle cx="38" cy="10" r="2" fill="#0F2A43" />
    </svg>
  );
}
