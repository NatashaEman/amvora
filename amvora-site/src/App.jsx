import {
  Routes,
  Route
} from "react-router-dom";

import { useState } from "react";
import { Check } from "lucide-react";
import { T } from "./styles/tokens.js";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";

import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Collections from "./pages/Collections.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import About from "./pages/About.jsx";
import Journal from "./pages/Journal.jsx";
import Contact from "./pages/Contact.jsx";
import FAQPage from "./pages/FAQPage.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import NotFound from "./pages/NotFound.jsx";

import { PRODUCTS } from "./data/products.js";

const KNOWN_PAGES = ["home", "shop", "collections", "product", "about", "journal", "contact", "faq", "cart", "checkout"];

export default function App() {
  const [page, setPage] = useState("home");
  const [activeId, setActiveId] = useState(null);
  const [cart, setCart] = useState({});
  const [toast, setToast] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [shopFilter, setShopFilter] = useState("All");

  const goTo = (p, id = null) => {
    setPage(KNOWN_PAGES.includes(p) ? p : "404");
    setActiveId(id);
    setMenuOpen(false);
    window.scrollTo?.(0, 0);
  };
  const goCollection = (cat) => { setShopFilter(cat); goTo("shop"); };

  const addToCart = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setToast("Added to cart");
    setTimeout(() => setToast(""), 1600);
  };
  const updateQty = (id, delta) => {
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };
  const runSearch = () => {
    if (!searchQuery.trim()) return;
    setShopFilter("All");
    goTo("shop");
    setSearchOpen(false);
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartItems = Object.entries(cart).map(([id, qty]) => ({ ...PRODUCTS.find((p) => p.id === id), qty }));
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const activeProduct = PRODUCTS.find((p) => p.id === activeId);

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: T.stone, color: T.ink, minHeight: "100vh" }}>
      <Header
        page={page} goTo={goTo} goCollection={goCollection} cartCount={cartCount}
        menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        searchOpen={searchOpen} setSearchOpen={setSearchOpen}
        searchQuery={searchQuery} setSearchQuery={setSearchQuery} runSearch={runSearch}
      />

      {page === "home" && <Home goTo={goTo} goCollection={goCollection} addToCart={addToCart} />}
      {page === "shop" && <Shop goTo={goTo} addToCart={addToCart} filter={shopFilter} setFilter={setShopFilter} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
      {page === "collections" && <Collections goCollection={goCollection} />}
      {page === "product" && (activeProduct ? <ProductPage product={activeProduct} goTo={goTo} addToCart={addToCart} /> : <NotFound goTo={goTo} />)}
      {page === "about" && <About goTo={goTo} />}
      {page === "journal" && <Journal />}
      {page === "contact" && <Contact />}
      {page === "faq" && <FAQPage />}
      {page === "cart" && <Cart items={cartItems} subtotal={subtotal} updateQty={updateQty} goTo={goTo} />}
      {page === "checkout" && <Checkout items={cartItems} subtotal={subtotal} goTo={goTo} />}
      {page === "404" && <NotFound goTo={goTo} />}

      <Footer goTo={goTo} />

      {toast && (
        <div style={{ position: "fixed", bottom: 100, left: "50%", transform: "translateX(-50%)", background: T.ink, color: T.paper, padding: "10px 18px", borderRadius: 999, fontSize: 14, display: "flex", alignItems: "center", gap: 8, zIndex: 60 }}>
          <Check size={15} /> {toast}
        </div>
      )}

      <ChatWidget open={chatOpen} setOpen={setChatOpen} />
    </div>
  );
}
