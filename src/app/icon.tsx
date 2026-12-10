import { ImageResponse } from "next/og";

// Favicon: the Streamline Workflows mark on cream (brand guidelines §02),
// matching the sidebar mark in `src/components/brand/streamline-mark.tsx`.

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#EFEBE1",
        }}
      >
        <svg width="32" height="32" viewBox="0 0 100 100">
          <circle cx="18" cy="22" r="7" fill="#1E3B2C" />
          <circle cx="44" cy="22" r="7" fill="#1E3B2C" />
          <circle cx="70" cy="22" r="7" fill="#1E3B2C" />
          <circle cx="18" cy="50" r="7" fill="#1E3B2C" />
          <rect x="37" y="43" width="47" height="14" rx="7" fill="#C2410C" />
          <circle cx="18" cy="78" r="7" fill="#1E3B2C" />
          <circle cx="44" cy="78" r="7" fill="#1E3B2C" />
          <circle cx="70" cy="78" r="7" fill="#1E3B2C" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
