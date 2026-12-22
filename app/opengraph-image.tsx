import { ImageResponse } from "next/og";

export const alt = "BornMate: meet the people born on your day";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, color: "#fff", background: "linear-gradient(100deg, #B00F14, #E8353A)" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 52, fontWeight: 800 }}>
          Born
          <div style={{ display: "flex", background: "#fff", color: "#B00F14", borderRadius: 16, padding: "2px 18px 6px", marginLeft: 8 }}>Mate</div>
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, lineHeight: 1.1, letterSpacing: -3, marginTop: 44, maxWidth: 900 }}>Meet the people born on your day</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 36 }}>bornmateapp.com</div>
      </div>
    ),
    size,
  );
}
