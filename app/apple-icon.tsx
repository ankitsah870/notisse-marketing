import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad: the Notisse mark (public/brand/notisse-icon.svg, as supplied) on a solid background iOS can round. */
export default async function AppleIcon() {
  const svg = await readFile(path.join(process.cwd(), "public/brand/notisse-icon.svg"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fafafa" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${svg.toString("base64")}`} width={84} height={110} alt="" />
      </div>
    ),
    size,
  );
}
