import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="9" fill="#ffb454" />
        <path
          d="M22.5 18.5A8 8 0 0 1 12.4 8.6a8 8 0 1 0 10.1 9.9Z"
          fill="#1a1204"
        />
        <path
          d="M17 13.5l2.2 2.2 4.3-4.4"
          stroke="#1a1204"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    { ...size }
  );
}
