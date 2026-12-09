export default function ImagePlaceholder() {
  return (
    <svg
      viewBox="0 0 400 192"
      className="h-48 w-full rounded"
      role="img"
      aria-label="No image available"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="192" fill="#E6EDF3" />
      <path d="M0 150l90-60 70 40 80-70 160 90v42H0Z" fill="#BFD3E3" />
      <path d="M0 170l110-50 90 40 90-45 110 60v17H0Z" fill="#9CB6CB" />
      <circle cx="310" cy="50" r="18" fill="#F59E0B" />
    </svg>
  );
}
