export function SmileyIcon({
  size = 30,
  bg = "#2f6b3f",
  fg = "#f8ffee",
}: {
  size?: number;
  bg?: string;
  fg?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <circle cx="15" cy="15" r="15" fill={bg} />
      <rect x="9" y="11" width="3.2" height="6" rx="1.6" fill={fg} />
      <rect x="17.8" y="11" width="3.2" height="6" rx="1.6" fill={fg} />
      <path
        d="M11.5 18.5 Q15 21.5 18.5 18.5"
        stroke={fg}
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
