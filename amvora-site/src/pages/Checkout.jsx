import { T } from "../styles/tokens.js";
import { Container, H, Btn } from "../components/ui.jsx";

export default function Checkout({ items, subtotal, goTo }) {
  return (
    <main>
      <Container style={{ padding: "56px 24px 96px", maxWidth: 560, textAlign: "center" }}>
        <H size={28} style={{ marginBottom: 10 }}>Checkout (concept)</H>
        <p style={{ fontSize: 14, color: T.inkSoft, marginBottom: 30 }}>
          This page shows the order summary a real checkout would confirm. Connect a payment provider like Stripe to make it functional.
        </p>
        <div style={{ background: T.paper, border: `1px solid ${T.mist}`, borderRadius: 16, padding: 22, textAlign: "left", marginBottom: 24 }}>
          {items.length === 0 ? (
            <p style={{ color: T.inkSoft, fontSize: 14 }}>Your cart is empty.</p>
          ) : (
            items.map((i) => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, padding: "6px 0" }}>
                <span>{i.name} × {i.qty}</span>
                <span>${i.price * i.qty}</span>
              </div>
            ))
          )}
          <div style={{ borderTop: `1px solid ${T.mist}`, marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span>Total</span>
            <span>${subtotal}</span>
          </div>
        </div>
        <Btn onClick={() => goTo("shop")} variant="outline">Continue shopping</Btn>
      </Container>
    </main>
  );
}
