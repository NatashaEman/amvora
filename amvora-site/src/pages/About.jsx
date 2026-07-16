import { T } from "../styles/tokens.js";
import { Container, Eyebrow, H } from "../components/ui.jsx";

export default function About() {
  return (
    <main>
      <Container style={{ padding: "56px 24px 96px", maxWidth: 760 }}>
        <Eyebrow>About</Eyebrow>
        <H size={32} style={{ marginBottom: 20 }}>A calmer way to live, one small fix at a time.</H>
        <p style={{ fontSize: 15.5, lineHeight: 1.8, color: T.inkSoft, marginBottom: 18 }}>
          AMVORA started with a simple observation: most clutter isn't a discipline problem, it's a design problem.
          Drawers don't have dividers. Stoves don't have shelves. Closets are built for fewer clothes than anyone actually owns.
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.8, color: T.inkSoft, marginBottom: 18 }}>
          So we make small, well-considered fixes for those exact gaps — nothing that requires a renovation, a drill,
          or a weekend you don't have. Just things that quietly do their one job well.
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.8, color: T.inkSoft }}>
          We're not trying to sell you a lifestyle. We're trying to give you back a little space to breathe, right where you already live.
        </p>
      </Container>
    </main>
  );
}
