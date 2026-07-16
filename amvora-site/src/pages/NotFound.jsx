import { T } from "../styles/tokens.js";
import { Btn } from "../components/ui.jsx";

export default function NotFound({ goTo }) {
  return (
    <main style={{ padding: "110px 24px", textAlign: "center" }}>
      <p style={{ fontFamily: "'Manrope',sans-serif", fontSize: 60, fontWeight: 800, color: T.moss }}>404</p>
      <p style={{ fontSize: 16, color: T.inkSoft, marginBottom: 26 }}>This corner of the house hasn't been organized yet.</p>
      <Btn onClick={() => goTo("home")}>Back home</Btn>
    </main>
  );
}
