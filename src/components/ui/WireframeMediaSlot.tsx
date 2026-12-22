import React from "react";

interface WireframeMediaSlotProps {
  label: string;
  className?: string;
}

/**
 * Neutral gray placeholder box for images, portraits, and map embeds.
 * Replace with <Image /> or map component when styling each section.
 */
export function WireframeMediaSlot({
  label,
  className = "aspect-[4/3]",
}: WireframeMediaSlotProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`w-full bg-wire-slot border border-wire-border flex items-center justify-center p-4 text-center ${className}`}
    >
      <span className="text-xs sm:text-sm text-wire-muted font-mono">
        {label}
      </span>
    </div>
  );
}

