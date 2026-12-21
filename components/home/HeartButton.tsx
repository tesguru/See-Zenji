"use client";

/** The heart used on villa photos, on the landing page and in search results. */
export default function HeartButton({
  saved,
  onToggle,
  label,
  className = "",
}: {
  saved: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={saved}
      aria-label={label}
      className={`transition-transform duration-200 hover:scale-110 active:scale-95 ${className}`}
    >
      <svg
        viewBox="0 0 28 26"
        className={`w-7 shrink-0 stroke-white transition-colors ${saved ? "fill-rose-500" : "fill-black/50"}`}
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M14 24.500C7 20 1.500 15 1.500 8.800 1.500 4.700 4.600 1.500 8.400 1.500c2.400 0 4.500 1.300 5.600 3.300 1.100-2 3.200-3.300 5.600-3.300 3.800 0 6.900 3.200 6.900 7.300C26.500 15 21 20 14 24.500Z" />
      </svg>
    </button>
  );
}
