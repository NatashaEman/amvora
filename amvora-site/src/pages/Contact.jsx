import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { T } from "../styles/tokens.js";
import { Container, Eyebrow, H, Btn } from "../components/ui.jsx";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <main>
      <Container style={{ padding: "56px 24px 96px" }}>
        <Eyebrow>Contact</Eyebrow>
        <H size={32} style={{ marginBottom: 30 }}>We're glad to hear from you.</H>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            {sent ? (
              <p style={{ color: T.moss, fontWeight: 600 }}>Thanks — we'll be in touch within a day.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input className="focusable" placeholder="Your name" style={{ border: `1px solid ${T.mistDark}`, borderRadius: 10, padding: 12, fontSize: 14, background: T.paper }} />
                <input className="focusable" placeholder="Email" style={{ border: `1px solid ${T.mistDark}`, borderRadius: 10, padding: 12, fontSize: 14, background: T.paper }} />
                <textarea className="focusable" placeholder="Message" rows={5} style={{ border: `1px solid ${T.mistDark}`, borderRadius: 10, padding: 12, fontSize: 14, background: T.paper, resize: "vertical" }} />
                <Btn onClick={() => setSent(true)} style={{ width: "fit-content" }}>Send message</Btn>
              </div>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 14, color: T.inkSoft }}>
            <div style={{ display: "flex", gap: 10 }}><Mail size={17} color={T.moss} /> hello@amvora.example</div>
            <div style={{ display: "flex", gap: 10 }}><Phone size={17} color={T.moss} /> Support: Mon–Fri, 9am–5pm</div>
            <div style={{ display: "flex", gap: 10 }}><MapPin size={17} color={T.moss} /> Shipping from regional fulfillment centers</div>
          </div>
        </div>
      </Container>
    </main>
  );
}
