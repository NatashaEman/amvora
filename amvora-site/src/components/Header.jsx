import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { T } from "../styles/tokens.js";
import { Container } from "./ui.jsx";

export default function Header({
  page, goTo, cartCount, menuOpen, setMenuOpen,
  searchOpen, setSearchOpen, searchQuery, setSearchQuery, runSearch,
}) {
  const links = [["Shop", "shop"], ["Collections", "collections"], ["Journal", "journal"], ["About", "about"], ["Contact", "contact"]];

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(237,234,226,0.92)", backdropFilter: "blur(8px)", borderBottom: `1px solid ${T.mist}` }}>
      <Container style={{ padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button className="focusable" onClick={() => goTo("home")} style={{ background: "none", border: "none", fontFamily: "'Manrope',sans-serif", fontSize: 21, fontWeight: 800, letterSpacing: 0.5 }}>
          AMVORA
        </button>

        <nav className="nav-links" style={{ display: "flex", gap: 26 }}>
          {links.map(([label, p]) => (
            <button key={p} className="focusable" onClick={() => goTo(p)} style={{ background: "none", border: "none", fontSize: 14, fontWeight: page === p ? 700 : 500, color: page === p ? T.moss : T.ink }}>
              {label}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div className="header-search" style={{ display: "flex", alignItems: "center", position: "relative" }}>
            {searchOpen && (
              <input
                autoFocus className="focusable" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runSearch()}
                placeholder="Search products…"
                style={{ position: "absolute", right: 30, width: 180, border: `1px solid ${T.mistDark}`, borderRadius: 999, padding: "7px 12px", fontSize: 13, background: T.paper }}
              />
            )}
            <button className="focusable" onClick={() => setSearchOpen((s) => !s)} aria-label="Search" style={{ background: "none", border: "none", display: "flex" }}>
              <Search size={18} />
            </button>
          </div>

          <button className="focusable" onClick={() => goTo("cart")} aria-label="Cart" style={{ background: "none", border: "none", position: "relative", display: "flex" }}>
            <ShoppingBag size={19} />
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: -8, right: -9, background: T.terracotta, color: T.paper, fontSize: 10, borderRadius: 999, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {cartCount}
              </span>
            )}
          </button>

          <button className="focusable" onClick={() => setMenuOpen((m) => !m)} aria-label="Menu" style={{ display: "none", background: "none", border: "none" }} data-mobile-only>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div style={{ borderTop: `1px solid ${T.mist}`, background: T.paper, padding: "16px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
          {links.map(([label, p]) => (
            <button key={p} className="focusable" onClick={() => goTo(p)} style={{ background: "none", border: "none", textAlign: "left", padding: "10px 0", fontSize: 15, fontWeight: 600 }}>
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
