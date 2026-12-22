import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} | ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#09090B", color: "#E6E8EE", padding: 72 }}>
        <div style={{ display: "flex", color: "#A3FF6B", fontSize: 38 }}>{site.handle}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, color: "#8A90A0", marginTop: 16 }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#A3FF6B" }}>{`$ ${site.status.toLowerCase()}`}</div>
      </div>
    ),
    size,
  );
}
