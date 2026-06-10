import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function AI() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = message;

    // add user message immediately
    setChat((prev) => [...prev, { role: "user", text: userMsg }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/ai/chat", {
        message: userMsg
      });

      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text: res.data?.reply || "⚠️ No response from AI"
        }
      ]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            "❌ AI Error: " +
            (err.response?.data?.error || err.message)
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <Navbar />

      <h1>🤖 AI Assistant</h1>

      {/* CHAT BOX */}
      <div
        className="card"
        style={{
          minHeight: "300px",
          maxHeight: "400px",
          overflowY: "auto"
        }}
      >
        {chat.length === 0 && (
          <p style={{ opacity: 0.6 }}>
            Start chatting with your AI assistant...
          </p>
        )}

        {chat.map((c, i) => (
          <p
            key={i}
            style={{
              color: c.role === "ai" ? "#00ffcc" : "#ffffff",
              marginBottom: "10px"
            }}
          >
            <b>{c.role === "ai" ? "AI:" : "You:"}</b> {c.text}
          </p>
        ))}

        {loading && (
          <p style={{ color: "#ffcc00" }}>⏳ AI is thinking...</p>
        )}
      </div>

      {/* INPUT AREA */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button onClick={sendMessage} disabled={loading}>
          {loading ? "Thinking..." : "Send 🚀"}
        </button>
      </div>
    </div>
  );
}