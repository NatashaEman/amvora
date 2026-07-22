import { Star } from "lucide-react";
import { T } from "../styles/tokens.js";

// Container
export function Container({ children, style }) {
  return (
    <div
      style={{
        maxWidth: 1160,
        margin: "0 auto",
        padding: "0 24px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Button
export function Btn({
  children,
  onClick,
  variant = "solid",
  style,
  ...rest
}) {
  const variants = {
    solid: {
      background: T.ink,
      color: T.paper,
      border: "none",
    },
    outline: {
      background: "transparent",
      color: T.ink,
      border: `1px solid ${T.ink}`,
    },
    terracotta: {
      background: T.terracotta,
      color: T.paper,
      border: "none",
    },
  };

  return (
    <button
      onClick={onClick}
      style={{
        padding: "12px 24px",
        borderRadius: "999px",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: 14,
        ...variants[variant],
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

// Heading
export function H({ children, size = 36, style }) {
  return (
    <h2
      style={{
        fontSize: size,
        fontWeight: 700,
        color: T.ink,
        margin: 0,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

// Small Label
export function Eyebrow({ children }) {
  return (
    <p
      style={{
        color: T.terracotta,
        textTransform: "uppercase",
        letterSpacing: 2,
        fontWeight: 700,
        fontSize: 12,
        marginBottom: 12,
      }}
    >
      {children}
    </p>
  );
}

// Product Image Placeholder
export function Photo({ Icon, height = 180 }) {
  return (
    <div
      style={{
        height,
        background: "#f5f5f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {Icon ? <Icon size={48} /> : "Image"}
    </div>
  );
}

// Star Rating
export function Stars({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[...Array(count)].map((_, i) => (
        <Star key={i} size={16} fill="gold" color="gold" />
      ))}
    </div>
  );
}