import { Minus, Plus } from "lucide-react";
import { T } from "../styles/tokens.js";
import { Container, H, Btn } from "../components/ui.jsx";

export default function Cart({ items, subtotal, updateQty, goTo }) {
  return (
    <main>
      <Container style={{ padding: "56px 24px 96px", maxWidth: 760 }}>
        <H size={30} style={{ marginBottom: 30 }}>Your cart</H>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px 0" }}>
            <p style={{ color: T.inkSoft, marginBottom: 18 }}>Nothing here yet.</p>
            <Btn onClick={() => goTo("shop")}>Browse the shop</Btn>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 14, background: T.paper, border: `1px solid ${T.mist}`, borderRadius: 14, padding: 14 }}>
                    <div style={{ width: 54, height: 54, background: T.stone, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon size={24} color={T.moss} strokeWidth={1.3} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 15, fontWeight: 700 }}>{item.name}</p>
                      <p style={{ fontSize: 13, color: T.mistDark }}>${item.price} each</p>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${T.mistDark}`, borderRadius: 999, padding: "4px 10px" }}>
                      <button className="focusable" onClick={() => updateQty(item.id, -1)} style={{ background: "none", border: "none", display: "flex" }}><Minus size={14} /></button>
                      <span style={{ fontSize: 13, minWidth: 14, textAlign: "center" }}>{item.qty}</span>
                      <button className="focusable" onClick={() => updateQty(item.id, 1)} style={{ background: "none", border: "none", display: "flex" }}><Plus size={14} /></button>
                    </div>
                    <span style={{ fontSize: 15, fontWeight: 700, minWidth: 50, textAlign: "right" }}>${item.price * item.qty}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ borderTop: `1px solid ${T.mist}`, paddingTop: 18, display: "flex", justifyContent: "space-between", marginBottom: 22 }}>
              <span style={{ fontWeight: 600 }}>Subtotal</span>
              <span style={{ fontWeight: 800, fontSize: 20 }}>${subtotal}</span>
            </div>
            <Btn style={{ width: "100%" }} onClick={() => goTo("checkout")}>Checkout</Btn>
          </>
        )}
      </Container>
    </main>
  );
}
