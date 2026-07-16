import { T } from "../styles/tokens.js";
import { Container } from "./ui.jsx";

export default function Footer({ goTo }) {
  return (
    <footer style={{ borderTop: `1px solid ${T.mist}`, background: T.paper, padding: "48px 24px 28px" }}>
      <Container style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 32, marginBottom: 32 }}>
        <div>
          <p style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 19, marginBottom: 8 }}>AMVORA</p>
          <p style={{ fontSize: 13, color: T.inkSoft }}>Space to breathe, right where you live.</p>
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Quick links</p>
          {["shop", "collections", "journal", "about"].map((p) => (
            <button key={p} className="focusable" onClick={() => goTo(p)} style={{ display: "block", background: "none", border: "none", fontSize: 13, color: T.inkSoft, padding: "4px 0", textAlign: "left" }}>
              {p[0].toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Support</p>
          {["contact", "faq"].map((p) => (
            <button key={p} className="focusable" onClick={() => goTo(p)} style={{ display: "block", background: "none", border: "none", fontSize: 13, color: T.inkSoft, padding: "4px 0", textAlign: "left" }}>
              {p.toUpperCase()}
            </button>
          ))}
          <p style={{ fontSize: 13, color: T.inkSoft, padding: "4px 0" }}>Shipping</p>
          <p style={{ fontSize: 13, color: T.inkSoft, padding: "4px 0" }}>Returns</p>
        </div>
        <div>
          <p style={{ fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Follow</p>
          <p style={{ fontSize: 13, color: T.inkSoft, padding: "4px 0" }}>Instagram</p>
          <p style={{ fontSize: 13, color: T.inkSoft, padding: "4px 0" }}>Pinterest</p>
          <p style={{ fontSize: 13, color: T.inkSoft, padding: "4px 0" }}>TikTok</p>
        </div>
      </Container>
      <Container style={{ borderTop: `1px solid ${T.mist}`, paddingTop: 18, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
        <p style={{ fontSize: 12, color: T.mistDark }}>© 2026 AMVORA. All rights reserved.</p>
        <p style={{ fontSize: 12, color: T.mistDark }}>Privacy Policy</p>
      </Container>
    </footer>
  );
}
