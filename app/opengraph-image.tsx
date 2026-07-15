import { ImageResponse } from "next/og";

export const alt = "KindPath fictional NDIS provider landing-page concept";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 82px",
        background: "linear-gradient(145deg, #dce8ef 0%, #fffaf0 58%, #ebc35b 100%)",
        color: "#17282b",
        fontFamily: "Georgia, serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 54, borderRadius: 27, background: "#183e3a" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 34 }}>KindPath</span>
          <span style={{ fontFamily: "Arial, sans-serif", fontSize: 14, letterSpacing: 3 }}>PORTFOLIO CONCEPT</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 930 }}>
        <span style={{ fontSize: 84, lineHeight: 0.95 }}>Support should move with life.</span>
        <span style={{ marginTop: 28, fontFamily: "Arial, sans-serif", fontSize: 22, color: "#536365" }}>
          A fictional participant-first landing page for an Australian disability support provider.
        </span>
      </div>
    </div>,
    size,
  );
}
