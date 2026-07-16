import { Leaf } from "lucide-react";
import { Container, Eyebrow, H, Photo } from "../components/ui.jsx";
import { T } from "../styles/tokens.js";
import { JOURNAL } from "../data/journal.js";

export default function Journal() {
  return (
    <main>
      <Container style={{ padding: "56px 24px 96px" }}>
        <Eyebrow>The Quiet Corner</Eyebrow>
        <H size={32} style={{ marginBottom: 30 }}>Notes on living with less noise.</H>
        <div className="grid-auto">
          {JOURNAL.concat(JOURNAL).slice(0, 6).map((j, i) => (
            <div key={i}>
              <Photo Icon={Leaf} height={160} />
              <p style={{ fontWeight: 700, fontSize: 16, marginTop: 12 }}>{j.title}</p>
              <p style={{ fontSize: 13.5, color: T.inkSoft, margin: "4px 0 6px" }}>{j.excerpt}</p>
              <p style={{ fontSize: 11.5, color: T.mistDark }}>{j.read}</p>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
