const MARK_PATH =
  "M 82.00 7.00 C 87.83 7.83 93.83 10.33 98.00 12.00 C 102.17 13.67 104.50 15.33 107.00 17.00 C 109.50 18.67 111.00 20.33 113.00 22.00 C 115.00 23.67 117.33 25.33 119.00 27.00 C 120.67 28.67 121.83 30.33 123.00 32.00 C 124.17 33.67 125.00 35.33 126.00 37.00 C 127.00 38.67 128.17 40.33 129.00 42.00 C 129.83 43.67 130.33 45.33 131.00 47.00 C 131.67 48.67 132.33 50.33 133.00 52.00 C 133.67 53.67 134.67 55.33 135.00 57.00 C 135.33 58.67 134.83 60.33 135.00 62.00 C 135.17 63.67 135.83 65.33 136.00 67.00 C 136.17 68.67 136.00 70.33 136.00 72.00 C 136.00 73.67 136.17 75.33 136.00 77.00 C 135.83 78.67 135.67 80.33 135.00 82.00 C 134.33 83.67 133.83 85.33 132.00 87.00 C 130.17 88.67 136.67 90.33 124.00 92.00 C 111.33 93.67 67.50 95.33 56.00 97.00 C 44.50 98.67 55.00 100.33 55.00 102.00 C 55.00 103.67 55.67 105.33 56.00 107.00 C 56.33 108.67 56.50 110.33 57.00 112.00 C 57.50 113.67 58.50 115.33 59.00 117.00 C 59.50 118.67 59.67 120.33 60.00 122.00 C 60.33 123.67 60.67 125.33 61.00 127.00 C 61.33 128.67 63.17 131.17 62.00 132.00 C 60.83 132.83 57.50 132.83 54.00 132.00 C 50.50 131.17 44.33 128.67 41.00 127.00 C 37.67 125.33 36.17 123.67 34.00 122.00 C 31.83 120.33 29.83 118.67 28.00 117.00 C 26.17 115.33 24.50 113.67 23.00 112.00 C 21.50 110.33 20.17 108.67 19.00 107.00 C 17.83 105.33 16.83 103.67 16.00 102.00 C 15.17 100.33 14.67 98.67 14.00 97.00 C 13.33 95.33 12.67 93.67 12.00 92.00 C 11.33 90.33 10.50 88.67 10.00 87.00 C 9.50 85.33 9.33 83.67 9.00 82.00 C 8.67 80.33 8.17 78.67 8.00 77.00 C 7.83 75.33 8.00 73.67 8.00 72.00 C 8.00 70.33 7.83 68.67 8.00 67.00 C 8.17 65.33 8.67 63.67 9.00 62.00 C 9.33 60.33 9.67 58.67 10.00 57.00 C 10.33 55.33 10.50 53.67 11.00 52.00 C 11.50 50.33 12.33 48.67 13.00 47.00 C 13.67 45.33 14.17 43.67 15.00 42.00 C 15.83 40.33 17.00 38.67 18.00 37.00 C 19.00 35.33 19.83 33.67 21.00 32.00 C 22.17 30.33 23.33 28.67 25.00 27.00 C 26.67 25.33 29.00 23.67 31.00 22.00 C 33.00 20.33 34.33 18.67 37.00 17.00 C 39.67 15.33 42.67 13.67 47.00 12.00 C 51.33 10.33 57.17 7.83 63.00 7.00 C 68.83 6.17 76.17 6.17 82.00 7.00 Z M 50 43 C 50 39.7 51.6 37 53.5 37 C 55.4 37 57 39.7 57 43 L 57 57 C 57 60.3 55.4 63 53.5 63 C 51.6 63 50 60.3 50 57 Z M 86 43 C 86 39.7 87.6 37 89.5 37 C 91.4 37 93 39.7 93 43 L 93 57 C 93 60.3 91.4 63 89.5 63 C 87.6 63 86 60.3 86 57 Z M 62 62 C 66 70 77 70 81 62 L 77 59 C 74 64 69 64 66 59 Z";

/** The Helô mascot mark, traced from the brand's own asset — same shape used in the favicon. */
export function LogoMark({
  size = 32,
  variant = "green",
}: {
  size?: number;
  variant?: "green" | "lime" | "white";
}) {
  const gradId = "helo-mark-grad";
  const fill =
    variant === "green"
      ? `url(#${gradId})`
      : variant === "white"
        ? "#FFFFFF"
        : "#C9FD8B";
  return (
    <svg
      width={size}
      height={(size * 148) / 153}
      viewBox="-4 -4 153 148"
      aria-hidden="true"
    >
      {variant === "green" && (
        <defs>
          <linearGradient id={gradId} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#8CE698" />
            <stop offset="100%" stopColor="#3FC373" />
          </linearGradient>
        </defs>
      )}
      <path fill={fill} fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

/** Rounded-square chat-style avatar: brand gradient background with the white mark, as it appears on WhatsApp. */
export function LogoAvatar({ size = 36 }: { size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-[28%]"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #41754A 0%, #4F9B5E 45%, #AB87FE 100%)",
      }}
    >
      <LogoMark size={size * 0.56} variant="white" />
    </div>
  );
}

/** Stacked brand lockup (mark above wordmark), as shown in the Helô brand materials. */
export function Logo({
  size = 34,
  variant = "green",
  wordmarkClassName = "text-helo-green-mid",
}: {
  size?: number;
  variant?: "green" | "lime";
  wordmarkClassName?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <LogoMark size={size} variant={variant} />
      <span
        className={`font-display font-bold leading-none ${wordmarkClassName}`}
        style={{ fontSize: size * 0.5 }}
      >
        helo
      </span>
    </div>
  );
}
