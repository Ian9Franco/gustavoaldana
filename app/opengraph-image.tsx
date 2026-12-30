import { ImageResponse } from "next/og";
import { brandInfo } from "@/lib/tokens";

export const alt = "Gustavo Aldana Propiedades · Ituzaingó y Zona Oeste";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#12233F",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#E1B857",
          }}
        >
          {brandInfo.license}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05 }}>
            {brandInfo.name}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.82)" }}>
            Inmobiliaria en Ituzaingó y Zona Oeste
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.7)" }}>
          {brandInfo.address} · WhatsApp {brandInfo.phoneDisplay}
        </div>
      </div>
    ),
    size
  );
}
