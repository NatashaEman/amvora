import { T } from "../styles/tokens.js";
import { Container, H, Photo } from "../components/ui.jsx";
import { COLLECTIONS } from "../data/collections.js";

export default function Collections({ goCollection }) {
  return (
    <main>
      <Container style={{ padding: "48px 24px 96px" }}>
        <H size={32} style={{ marginBottom: 6 }}>Collections</H>
        <p style={{ color: T.inkSoft, marginBottom: 30, fontSize: 15 }}>Every room has its own kind of clutter. Start with yours.</p>
        <div className="grid-auto">
          {COLLECTIONS.map((c) => (
            <button key={c.id} className="focusable" onClick={() => goCollection(c.id)} style={{ background: "none", border: "none", textAlign: "left", padding: 0 }}>
              <Photo Icon={c.icon} height={180} size={48} />
              <p style={{ fontWeight: 700, fontSize: 17, marginTop: 14 }}>{c.id}</p>
              <p style={{ fontSize: 13.5, color: T.inkSoft }}>{c.blurb}</p>
            </button>
          ))}
        </div>
      </Container>
    </main>
  );
}
