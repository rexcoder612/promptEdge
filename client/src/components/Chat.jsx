import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = async () => {
    if (!input) return;
  
    const userMessage = { role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
  
    setInput("");
  
    let assistantMessage = { role: "assistant", content: "" };
    setMessages(prev => [...prev, assistantMessage]);
  
    const res = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });
  
    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");
  
    let done = false;
    let accumulated = "";
  
    while (!done) {
      const { value, done: doneReading } = await reader.read();
      done = doneReading;
  
      const chunk = decoder.decode(value);
      accumulated += chunk;
  
      setMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content: accumulated,
        };
        return updated;
      });
    }
  };

  return (
    <div>
      <div>
        {messages.map((msg, i) => (
          <div key={i}>
            <b>{msg.role}:</b> {msg.content}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}