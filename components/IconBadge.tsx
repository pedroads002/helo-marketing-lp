import type { LucideIcon } from "lucide-react";

/** Circular gradient badge used in place of emoji, tying icons back to the brand palette. */
export function IconBadge({
  icon: Icon,
  size = 44,
}: {
  icon: LucideIcon;
  size?: number;
}) {
  return (
    <div
      className="inline-flex shrink-0 items-center justify-center rounded-2xl"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #DFF6C6, #E7DDFB)",
      }}
    >
      <Icon size={size * 0.5} strokeWidth={2} className="text-helo-green-mid" />
    </div>
  );
}
