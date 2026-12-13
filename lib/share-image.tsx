import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const marker = await readFile(join(process.cwd(), "fonts/PermanentMarker-Regular.woff"));

export const alt = "Kyle Jardine";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function ShareImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#16130F",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 160,
            height: 160,
            borderRadius: 80,
            background: "#FFC531",
            marginRight: 48,
          }}
        />
        <div
          style={{
            display: "flex",
            fontFamily: "Permanent Marker",
            fontSize: 92,
            color: "#F4EBDD",
          }}
        >
          Kyle Jardine
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Permanent Marker",
          data: marker,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
