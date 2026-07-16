import { Star } from "lucide-react";
import { T } from "../styles/tokens.js";

export function Container({ children, style }) {
  return <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px", ...style }}>{children}</div>;
}

export function Btn({ children, onClick, variant = "solid", style, ...rest }) {
  const base = {
    fontFamily: "'Inter',sans-serif", fontWeight: 600, fontSize: 14.5, borderRadius: 999,
    padding: "13px 28px", border: "1px solid transparent", display: "inline-flex",
    alignItems: "center", gap: 8, justifyContent: "center",
  };
  const variants = {
    solid: { background: T.ink, color: T.paper },
    outline: { background: "transparent", color: T.ink, borderColor: T.ink },
    terracotta: { background: T.terracotta, color: T.paper },
  };
  return (
    <button className="focusable" onClick={onClick} style={{ ...base, ...variants[variant], ...style }} {...rest}>
      {children}
    </button>
  );
}

export function Eyebrow({ children }) {
  return (
    <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: T.moss, fontWeight: 600, marginBottom: 12 }}>
      {children}
    </p>
  );
}

export function H({ children, size = 30, style }) {
  return (
    <h2 style={{ fontFamily: "'Manrope',sans-serif", fontWeight: 700, fontSize: size, color: T.ink, letterSpacing: -0.5, ...style }}>
      {children}
    </h2>
  );
}

export function Photo({ Icon, size = 40, tone = T.stone, height = 200 }) {
  // Placeholder "lifestyle" panel — swap for real photography when available.
  return (
    <div style={{ position: "relative", height, borderRadius: 16, overflow: "hidden", background: `linear-gradient(135deg, ${tone}, ${T.paper})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", width: height * 0.9, height: height * 0.9, borderRadius: "50%", background: "rgba(92,107,79,0.10)", top: -height * 0.3, right: -height * 0.2 }} />
      <div style={{ position: "absolute", width: height * 0.6, height: height * 0.6, borderRadius: "50%", background: "rgba(188,122,85,0.10)", bottom: -height * 0.2, left: -height * 0.15 }} />
      <Icon size={size} color={T.moss} strokeWidth={1.2} style={{ position: "relative" }} />
    </div>
  );
}

export function Stars({ n }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} fill={i < n ? T.terracotta : "none"} color={T.terracotta} />
      ))}
    </div>
  );
}
