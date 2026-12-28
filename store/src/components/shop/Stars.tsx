// Five stars (or `count`), filled to `value` (0–5, fractions shown as a partly filled star).
const STAR = "M12 2.5l2.92 6.06 6.58.86-4.84 4.57 1.22 6.51L12 17.3l-5.88 3.2 1.22-6.51L2.5 9.42l6.58-.86z";

export default function Stars({
  value,
  size = 14,
  className = "",
  label,
  count = 5,
}: {
  value: number;
  count?: number; // number of stars drawn
  size?: number;
  className?: string;
  label?: string; // accessible text; defaults to "4.5 out of 5 stars"
}) {
  return (
    <span
      role="img"
      aria-label={label ?? `${Math.round(value * 10) / 10} out of 5 stars`}
      className={`inline-flex items-center gap-[2px] text-[#1d1d1f] ${className}`}
    >
      {Array.from({ length: count }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
            <svg viewBox="0 0 24 24" width={size} height={size} className="absolute inset-0" aria-hidden>
              <path d={STAR} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
            {fill > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
                  <path d={STAR} fill="currentColor" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
