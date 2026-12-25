import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad: the same pin as the tab icon (app/icon.svg), on a solid background iOS can round. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa" }}>
        <svg width="112" height="112" viewBox="0 0 32 32">
          <path d="M16 2a14 14 0 0 1 14 14 14 14 0 0 1-14 14H2V16A14 14 0 0 1 16 2Z" fill="#3b3fe4" />
          <circle cx="16" cy="16" r="4.5" fill="#fff" />
        </svg>
      </div>
    ),
    size,
  );
}
