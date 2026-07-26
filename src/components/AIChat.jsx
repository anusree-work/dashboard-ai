import { useState, useRef, useEffect } from "react";
import { sendMessage } from "../services/gemini";

const suggestions = ["Analyze revenue trends", "How are users performing?", "Traffic breakdown", "Any failed transactions?"];

export default function AIChat() {
  const [messages, setMessages] = useState([
    { from: "ai", text: "👋 Hi! I'm your AI analyst powered by Gemini. Ask me anything about your dashboard data." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");

    const history = [...messages];
    setMessages((prev) => [...prev, { from: "user", text: userText }]);
    setLoading(true);

    // Add placeholder for streaming
    setMessages((prev) => [...prev, { from: "ai", text: "", typing: true }]);

    try {
      const stream = await sendMessage(history, userText);
      let fullText = "";

      for await (const chunk of stream) {
        fullText += chunk.text();
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { from: "ai", text: fullText, typing: true };
          return updated;
        });
      }

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { from: "ai", text: fullText };
        return updated;
      });
    } catch (err) {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          from: "ai",
          text: "⚠️ " + (err.message?.includes("API_KEY") ? "Invalid API key. Please check your .env file." : "Something went wrong. Please try again."),
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-column" style={{ height: "100%" }}>
      {/* Messages */}
      <div className="flex flex-column gap-2 p-3 overflow-y-auto" style={{ maxHeight: 300, minHeight: 180 }}>
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex gap-2 ${m.from === "user" ? "justify-content-end" : "justify-content-start"}`}
          >
            {m.from === "ai" && (
              <div
                className="border-circle flex align-items-center justify-content-center flex-shrink-0"
                style={{ width: 28, height: 28, background: "#6366f115", marginTop: 2 }}
              >
                <i className="pi pi-bolt text-xs" style={{ color: "#6366f1" }} />
              </div>
            )}
            <div
              className="p-3 border-round-xl text-sm line-height-3"
              style={{
                maxWidth: "82%",
                background: m.from === "user" ? "#6366f1" : "#f1f5f9",
                color: m.from === "user" ? "#fff" : "#1e293b",
                whiteSpace: "pre-wrap",
              }}
            >
              {m.text}
              {m.typing && (
                <span className="ml-1" style={{ opacity: 0.6 }}>
                  <span className="typing-dot">●</span>
                </span>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="flex flex-wrap gap-2 px-3 pb-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => send(s)}
              className="text-xs px-2 py-1 border-round-xl border-1"
              style={{ background: "transparent", borderColor: "#6366f1", color: "#6366f1", cursor: "pointer" }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 p-3 border-top-1 surface-border">
        <input
          className="p-inputtext p-component flex-1 text-sm"
          placeholder="Ask about revenue, users, traffic..."
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button
          className="p-button p-component p-button-primary px-3"
          onClick={() => send()}
          disabled={loading}
          style={{ opacity: loading ? 0.6 : 1 }}
        >
          {loading ? <i className="pi pi-spin pi-spinner" /> : <i className="pi pi-send" />}
        </button>
      </div>
    </div>
  );
}
