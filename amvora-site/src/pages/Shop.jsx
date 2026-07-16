import { T } from "../styles/tokens.js";
import { Container, H } from "../components/ui.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { PRODUCTS } from "../data/products.js";

export default function Shop({ goTo, addToCart, filter, setFilter, searchQuery, setSearchQuery }) {
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
  const visible = PRODUCTS.filter(
    (p) => (filter === "All" || p.category === filter) && p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main>
      <Container style={{ padding: "48px 24px 96px" }}>
        <H size={32} style={{ marginBottom: 6 }}>Shop</H>
        <p style={{ color: T.inkSoft, marginBottom: 26, fontSize: 15 }}>Five rooms. One rule — it has to earn its shelf.</p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 30, alignItems: "center" }}>
          {categories.map((c) => (
            <button key={c} className="focusable" onClick={() => setFilter(c)} style={{ padding: "8px 16px", borderRadius: 999, fontSize: 13, fontWeight: 600, border: `1px solid ${filter === c ? T.ink : T.mistDark}`, background: filter === c ? T.ink : "transparent", color: filter === c ? T.paper : T.ink }}>
              {c}
            </button>
          ))}
          <input className="focusable" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search…"
            style={{ marginLeft: "auto", border: `1px solid ${T.mistDark}`, borderRadius: 999, padding: "8px 16px", fontSize: 13, background: T.paper }} />
        </div>
        {visible.length === 0 ? (
          <p style={{ color: T.inkSoft }}>No products match — try a different search or category.</p>
        ) : (
          <div className="grid-auto">{visible.map((p) => <ProductCard key={p.id} product={p} goTo={goTo} addToCart={addToCart} />)}</div>
        )}
      </Container>
    </main>
  );
}
