import { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send } from "lucide-react";
import { T } from "../styles/tokens.js";
import { SYSTEM_PROMPT } from "../data/systemPrompt.js";

export default function ChatWidget({ open, setOpen }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi — I'm here if you have questions about what might fit your space. What are you trying to organize?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const nextMessages = [...messages, { role: "user", content: input }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const text = (data.content || []).map((b) => (b.type === "text" ? b.text : "")).join("\n").trim();
      setMessages((m) => [...m, { role: "assistant", content: text || "Sorry, could you try that again?" }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Something went wrong reaching the assistant — please try again shortly." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className="focusable"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        style={{ position: "fixed", bottom: 24, right: 24, width: 56, height: 56, borderRadius: "50%", background: T.ink, color: T.paper, border: "none", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(0,0,0,0.25)", zIndex: 61 }}
      >
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </button>

      {open && (
        <div style={{ position: "fixed", bottom: 92, right: 24, width: 340, maxWidth: "calc(100vw - 48px)", height: 440, background: T.paper, borderRadius: 18, border: `1px solid ${T.mist}`, boxShadow: "0 12px 40px rgba(0,0,0,0.18)", display: "flex", flexDirection: "column", overflow: "hidden", zIndex: 61, animation: "fadeUp .2s ease" }}>
          <div style={{ padding: "14px 16px", borderBottom: `1px solid ${T.mist}`, background: T.stone }}>
            <p style={{ fontFamily: "'Manrope',sans-serif", fontSize: 15, fontWeight: 700 }}>AMVORA Assistant</p>
            <p style={{ fontSize: 11.5, color: T.mistDark }}>Ask about products or find what fits</p>
          </div>
          <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", background: m.role === "user" ? T.ink : T.stone, color: m.role === "user" ? T.paper : T.ink, padding: "9px 13px", borderRadius: 14, fontSize: 13.5, lineHeight: 1.5, maxWidth: "85%" }}>
                {m.content}
              </div>
            ))}
            {loading && <div style={{ alignSelf: "flex-start", color: T.mistDark, fontSize: 13 }}>Typing…</div>}
          </div>
          <div style={{ display: "flex", gap: 8, padding: 12, borderTop: `1px solid ${T.mist}` }}>
            <input
              className="focusable" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message…"
              style={{ flex: 1, border: `1px solid ${T.mistDark}`, borderRadius: 999, padding: "9px 14px", fontSize: 13, outline: "none", background: T.paper }}
            />
            <button className="focusable" onClick={send} disabled={loading} style={{ background: T.ink, color: T.paper, border: "none", borderRadius: "50%", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Send size={15} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
