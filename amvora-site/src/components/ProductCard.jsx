import { T } from "../styles/tokens.js";
import { Photo, Btn } from "./ui.jsx";

export default function ProductCard({ product, goTo, addToCart }) {
  const Icon = product.icon;
  return (
    <div style={{ background: T.paper, borderRadius: 16, overflow: "hidden", border: `1px solid ${T.mist}`, display: "flex", flexDirection: "column" }}>
      <button className="focusable" onClick={() => goTo("product", product.id)} style={{ border: "none", padding: 0, position: "relative", width: "100%", background: "none" }}>
        {product.tag && (
          <span style={{ position: "absolute", top: 10, left: 10, zIndex: 2, background: T.terracotta, color: T.paper, fontSize: 10, padding: "4px 9px", borderRadius: 999, fontWeight: 700, letterSpacing: 0.5 }}>
            {product.tag.toUpperCase()}
          </span>
        )}
        <Photo Icon={Icon} height={160} />
      </button>
      <div style={{ padding: "16px 16px 18px", display: "flex", flexDirection: "column", flex: 1 }}>
        <p style={{ fontSize: 11, color: T.mistDark, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6, fontWeight: 600 }}>
          {product.category}
        </p>
        <button className="focusable" onClick={() => goTo("product", product.id)} style={{ background: "none", border: "none", textAlign: "left", fontFamily: "'Manrope',sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
          {product.name}
        </button>
        <p style={{ fontSize: 13, color: T.inkSoft, marginBottom: 14, flex: 1 }}>{product.benefit}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 16, fontWeight: 700 }}>${product.price}</span>
          <Btn onClick={() => addToCart(product.id)} style={{ padding: "8px 16px", fontSize: 12.5 }}>Add to cart</Btn>
        </div>
      </div>
    </div>
  );
}
