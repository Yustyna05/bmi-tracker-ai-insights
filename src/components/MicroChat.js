import React, { useState } from "react";
import axios from "axios";

export default function MicroChat({ data }) {
    const [q, setQ] = useState("");
    const [messages, setMessages] = useState([]);

    const send = async () => {
        if (!q) return;
        const newMsg = { role: "user", text: q };
        setMessages(prev => [...prev, newMsg]);
        setQ("");
        try {
            const res = await axios.post("/api/ai/chat", { question: q, data });
            setMessages(prev => [...prev, { role: "ai", text: res.data.answer }]);
        } catch (e) {
            setMessages(prev => [...prev, { role: "ai", text: "AI error" }]);
        }
    };

    return (
        <div>
            <div className="messages">
                {messages.map((m, i) => <div key={i} style={{ marginBottom: 8 }}>
                    <b style={{ color: m.role === "user" ? "#246" : "#1f6a44" }}>{m.role}:</b> <span>{m.text}</span>
                </div>)}
            </div>
            <div className="input">
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="What should I eat today? Or explain my chart..." />
                <button onClick={send}>Ask</button>
            </div>
        </div>
    );
}
