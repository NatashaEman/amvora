import { useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ChevronDown } from "lucide-react";
import { T } from "../styles/tokens.js";
import { Container, Btn, H, Photo, Stars } from "../components/ui.jsx";
import { PRODUCTS } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

export default function ProductPage({ product, goTo, addToCart }) {
  const Icon = product.icon;
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState(null);
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const relatedFill = related.length ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main>
      <Container style={{ padding: "40px 24px 96px" }}>
        <button
          className="focusable"
          onClick={() => goTo("shop")}
          style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: T.moss, fontWeight: 600, marginBottom: 24 }}
        >
          <ArrowLeft size={15} /> Back to shop
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start", marginBottom: 56 }}>
          <div>
            <Photo Icon={Icon} size={90} height={380} />
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ flex: 1, height: 60, borderRadius: 10, background: T.paper, border: `1px solid ${T.mist}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={20} color={T.moss} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize: 12, color: T.mistDark, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 600, marginBottom: 8 }}>{product.category}</p>
            <h1 style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 30, marginBottom: 10 }}>{product.name}</h1>
            <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>${product.price}</p>
            <p style={{ fontSize: 15, color: T.inkSoft, lineHeight: 1.65, marginBottom: 20 }}>{product.description}</p>

            <div style={{ background: T.paper, border: `1px solid ${T.mist}`, borderRadius: 14, padding: "14px 16px", marginBottom: 20 }}>
              <p style={{ fontSize: 12, color: T.mistDark, fontWeight: 700, marginBottom: 4 }}>THE PROBLEM</p>
              <p style={{ fontSize: 14, color: T.ink }}>{product.problem}</p>
            </div>

            <ul style={{ margin: "0 0 24px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {product.keyBenefits.map((b) => (
                <li key={b} style={{ display: "flex", gap: 8, fontSize: 14, color: T.ink }}>
                  <Check size={16} color={T.moss} style={{ flexShrink: 0, marginTop: 2 }} />
                  {b}
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${T.mistDark}`, borderRadius: 999, padding: "6px 12px" }}>
                <button className="focusable" onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ background: "none", border: "none", display: "flex" }}>
                  <Minus size={14} />
                </button>
                <span style={{ fontSize: 14, minWidth: 16, textAlign: "center" }}>{qty}</span>
                <button className="focusable" onClick={() => setQty((q) => q + 1)} style={{ background: "none", border: "none", display: "flex" }}>
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <Btn style={{ flex: 1 }} onClick={() => { for (let i = 0; i < qty; i++) addToCart(product.id); }}>Add to cart</Btn>
              <Btn variant="terracotta" style={{ flex: 1 }} onClick={() => { for (let i = 0; i < qty; i++) addToCart(product.id); goTo("checkout"); }}>Buy now</Btn>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 56 }}>
          <div>
            <H size={19} style={{ marginBottom: 12 }}>Features</H>
            <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6 }}>
              {product.features.map((f) => <li key={f} style={{ fontSize: 14, color: T.inkSoft }}>{f}</li>)}
            </ul>
          </div>
          <div>
            <H size={19} style={{ marginBottom: 12 }}>Specifications</H>
            <table style={{ width: "100%", fontSize: 14, borderCollapse: "collapse" }}>
              <tbody>
                {Object.entries(product.specs).map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: `1px solid ${T.mist}` }}>
                    <td style={{ padding: "8px 0", color: T.mistDark, fontWeight: 600 }}>{k}</td>
                    <td style={{ padding: "8px 0", textAlign: "right" }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginBottom: 56 }}>
          <H size={19} style={{ marginBottom: 12 }}>Frequently asked</H>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {product.faqs.map(([q, a], i) => (
              <div key={q} style={{ border: `1px solid ${T.mist}`, borderRadius: 12, overflow: "hidden", background: T.paper }}>
                <button
                  className="focusable"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: "100%", background: "none", border: "none", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 14, fontWeight: 600, textAlign: "left" }}
                >
                  {q} <ChevronDown size={16} style={{ transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform .15s" }} />
                </button>
                {openFaq === i && <p style={{ padding: "0 16px 16px", fontSize: 13.5, color: T.inkSoft }}>{a}</p>}
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 56 }}>
          <H size={19} style={{ marginBottom: 12 }}>Customer reviews</H>
          <div className="grid-auto">
            {product.reviews.map(([name, stars, text]) => (
              <div key={name} style={{ border: `1px solid ${T.mist}`, borderRadius: 12, padding: 16, background: T.paper }}>
                <Stars n={stars} />
                <p style={{ fontSize: 13.5, margin: "10px 0 6px" }}>"{text}"</p>
                <p style={{ fontSize: 12, color: T.mistDark, fontWeight: 600 }}>{name}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 56, fontSize: 13.5, color: T.inkSoft }}>
          <div>
            <p style={{ fontWeight: 700, color: T.ink, marginBottom: 6 }}>Shipping</p>
            <p>Ships within 2–4 business days. Delivery typically 1–2 weeks depending on location.</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: T.ink, marginBottom: 6 }}>Returns</p>
            <p>Unused items in original packaging can be returned within 30 days for a full refund.</p>
          </div>
        </div>

        <div>
          <H style={{ marginBottom: 20 }}>You might also like</H>
          <div className="grid-auto">
            {relatedFill.map((p) => <ProductCard key={p.id} product={p} goTo={goTo} addToCart={addToCart} />)}
          </div>
        </div>
      </Container>
    </main>
  );
}
