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
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 6px 12px -5px rgba(47,107,63,0.28)",
      }}
    >
      <Icon size={size * 0.5} strokeWidth={2} className="text-helo-green-mid" />
    </div>
  );
}
