import { useState } from "react";
import { Sparkles, ArrowRight, Leaf, ShieldCheck, Truck, Heart } from "lucide-react";
import { T } from "../styles/tokens.js";
import { Container, Btn, Eyebrow, H, Photo, Stars } from "../components/ui.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS } from "../data/products.js";
import { COLLECTIONS } from "../data/collections.js";
import { TESTIMONIALS } from "../data/testimonials.js";
import { JOURNAL } from "../data/journal.js";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section style={{ padding: "72px 24px", textAlign: "center" }}>
      <Container style={{ maxWidth: 480 }}>
        <H size={24} style={{ marginBottom: 10 }}>Practical tips, not promotions</H>
        <p style={{ fontSize: 14, color: T.inkSoft, marginBottom: 22 }}>One short email a month on simple home routines. No spam, no sale blasts.</p>
        {sent ? (
          <p style={{ color: T.moss, fontWeight: 600, fontSize: 14 }}>You're on the list — welcome.</p>
        ) : (
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <input className="focusable" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com"
              style={{ border: `1px solid ${T.mistDark}`, borderRadius: 999, padding: "12px 18px", fontSize: 14, width: 240, background: T.paper }} />
            <Btn onClick={() => email.includes("@") && setSent(true)}>Subscribe</Btn>
          </div>
        )}
      </Container>
    </section>
  );
}

export default function Home({ goTo, goCollection, addToCart }) {
  const bestSellers = PRODUCTS.filter((p) => p.tag === "Bestseller");
  const reasons = [
    { icon: Leaf, t: "Thoughtfully selected", d: "Every product earns its place by solving one real problem well." },
    { icon: ShieldCheck, t: "Affordable quality", d: "Honest materials and honest pricing — no inflated 'discounts.'" },
    { icon: Truck, t: "Renter friendly", d: "Nothing requires drilling, damage, or a landlord's permission." },
    { icon: Heart, t: "Easy everyday use", d: "Set up once, use daily, forget it's even there." },
  ];

  return (
    <main>
      <section style={{ position: "relative", padding: "88px 24px 64px", overflow: "hidden" }}>
        <Container style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <Eyebrow>Home Organization</Eyebrow>
            <h1 style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem,5vw,3.4rem)", lineHeight: 1.1, letterSpacing: -1, marginBottom: 20 }}>
              Space to Breathe, Right Where You Live.
            </h1>
            <p style={{ fontSize: 16.5, color: T.inkSoft, maxWidth: 440, lineHeight: 1.65, marginBottom: 30 }}>
              Simple, well-made fixes for the corners of your home that never quite settled — no tools, no renovations, no clutter left behind.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Btn onClick={() => goTo("shop")}>Shop Best Sellers</Btn>
              <Btn variant="outline" onClick={() => goTo("collections")}>Explore Collections</Btn>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div className="breathe" style={{ position: "absolute", inset: -30, borderRadius: 28, background: `radial-gradient(circle, ${T.moss}22, transparent 70%)`, animation: "breathe 6s ease-in-out infinite" }} />
            <Photo Icon={Sparkles} size={64} height={360} tone="#dce3d4" />
          </div>
        </Container>
      </section>

      <section style={{ padding: "20px 24px 72px" }}>
        <Container>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
            <H size={24}>Shop by room</H>
            <button className="focusable" onClick={() => goTo("collections")} style={{ background: "none", border: "none", fontSize: 13, fontWeight: 600, color: T.moss, display: "flex", alignItems: "center", gap: 4 }}>
              View all <ArrowRight size={13} />
            </button>
          </div>
          <div className="grid-auto">
            {COLLECTIONS.map((c) => (
              <button key={c.id} className="focusable" onClick={() => goCollection(c.id)} style={{ background: "none", border: "none", textAlign: "left", padding: 0 }}>
                <Photo Icon={c.icon} height={140} />
                <p style={{ fontWeight: 700, fontSize: 15, marginTop: 12 }}>{c.id}</p>
                <p style={{ fontSize: 13, color: T.inkSoft }}>{c.blurb}</p>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ borderTop: `1px solid ${T.mist}`, borderBottom: `1px solid ${T.mist}`, padding: "56px 24px", textAlign: "center" }}>
        <Container style={{ maxWidth: 680 }}>
          <Eyebrow>Why AMVORA</Eyebrow>
          <p style={{ fontFamily: "'Manrope',sans-serif", fontSize: 22, fontWeight: 700, lineHeight: 1.5 }}>
            AMVORA exists because everyday clutter shouldn't cost you your calm — and the right small fix can quietly give both back.
          </p>
        </Container>
      </section>

      <section style={{ padding: "72px 24px" }}>
        <Container>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 }}>
            <H>Best sellers</H>
            <button className="focusable" onClick={() => goTo("shop")} style={{ background: "none", border: "none", fontSize: 13, fontWeight: 600, color: T.moss }}>View all →</button>
          </div>
          <div className="grid-auto">{bestSellers.map((p) => <ProductCard key={p.id} product={p} goTo={goTo} addToCart={addToCart} />)}</div>
        </Container>
      </section>

      <section style={{ background: T.paper, padding: "72px 24px" }}>
        <Container>
          <H style={{ marginBottom: 32 }}>Why choose AMVORA</H>
          <div className="grid-auto">
            {reasons.map((r) => (
              <div key={r.t}>
                <r.icon size={26} color={T.moss} strokeWidth={1.4} style={{ marginBottom: 12 }} />
                <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{r.t}</p>
                <p style={{ fontSize: 13.5, color: T.inkSoft, lineHeight: 1.6 }}>{r.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ padding: "72px 24px" }}>
        <Container>
          <H style={{ marginBottom: 32 }}>What people say</H>
          <div className="grid-auto">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} style={{ background: T.paper, border: `1px solid ${T.mist}`, borderRadius: 16, padding: 22 }}>
                <Stars n={5} />
                <p style={{ fontSize: 14, lineHeight: 1.6, margin: "12px 0 16px", color: T.ink }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: T.moss, color: T.paper, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700 }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700 }}>{t.name}</p>
                    <p style={{ fontSize: 11.5, color: T.inkSoft }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section style={{ background: T.paper, padding: "72px 24px" }}>
        <Container>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 }}>
            <H>The Quiet Corner</H>
            <button className="focusable" onClick={() => goTo("journal")} style={{ background: "none", border: "none", fontSize: 13, fontWeight: 600, color: T.moss }}>Read the journal →</button>
          </div>
          <div className="grid-auto">
            {JOURNAL.map((j) => (
              <div key={j.title}>
                <Photo Icon={Leaf} height={140} />
                <p style={{ fontWeight: 700, fontSize: 15, marginTop: 12 }}>{j.title}</p>
                <p style={{ fontSize: 13, color: T.inkSoft, margin: "4px 0 6px" }}>{j.excerpt}</p>
                <p style={{ fontSize: 11.5, color: T.mistDark }}>{j.read}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </main>
  );
}
