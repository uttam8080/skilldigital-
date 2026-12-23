"use client";

export default function SectionDivider({
  variant = "tilt",
  topColor = "#0f172a",
  topBackground,
  bottomColor = "#ffffff",
  height = 72,
  className = "",
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-10 w-full overflow-hidden leading-none -my-[2px] ${className}`}
      style={{ background: topBackground || topColor, height: `${height}px` }}
    >
      {variant === "tilt" && (
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[calc(100%+2px)] w-full"
        >
          <path d="M0,18 L1440,95 L1440,102 L0,102 Z" fill={bottomColor} />
        </svg>
      )}

      {variant === "tilt-reverse" && (
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[calc(100%+2px)] w-full"
        >
          <path d="M0,95 L1440,18 L1440,102 L0,102 Z" fill={bottomColor} />
        </svg>
      )}

      {variant === "curve-opacity" && (
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block h-[calc(100%+2px)] w-full"
        >
          {/* Outer soft translucent curve */}
          <path
            d="M0,28 C360,115 1080,115 1440,28 L1440,122 L0,122 Z"
            fill={bottomColor}
            fillOpacity="0.28"
          />
          {/* Middle translucent curve */}
          <path
            d="M0,52 C380,118 1060,118 1440,52 L1440,122 L0,122 Z"
            fill={bottomColor}
            fillOpacity="0.52"
          />
          {/* Solid front curve */}
          <path
            d="M0,76 C420,124 1020,124 1440,76 L1440,122 L0,122 Z"
            fill={bottomColor}
          />
        </svg>
      )}
    </div>
  );
}
