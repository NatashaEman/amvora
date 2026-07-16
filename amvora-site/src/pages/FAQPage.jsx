import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { T } from "../styles/tokens.js";
import { Container, Eyebrow, H } from "../components/ui.jsx";
import { SITE_FAQS } from "../data/siteFaqs.js";

export default function FAQPage() {
  const [open, setOpen] = useState(null);
  return (
    <main>
      <Container style={{ padding: "56px 24px 96px", maxWidth: 720 }}>
        <Eyebrow>FAQ</Eyebrow>
        <H size={32} style={{ marginBottom: 30 }}>Good to know before you order.</H>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {SITE_FAQS.map(([q, a], i) => (
            <div key={q} style={{ border: `1px solid ${T.mist}`, borderRadius: 12, overflow: "hidden", background: T.paper }}>
              <button
                className="focusable"
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", background: "none", border: "none", padding: "16px 18px", display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 600, textAlign: "left" }}
              >
                {q} <ChevronDown size={16} style={{ transform: open === i ? "rotate(180deg)" : "none", transition: "transform .15s", flexShrink: 0 }} />
              </button>
              {open === i && <p style={{ padding: "0 18px 16px", fontSize: 14, color: T.inkSoft }}>{a}</p>}
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
