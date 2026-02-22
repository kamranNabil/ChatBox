import { useState, useEffect } from "react";
import axios from "axios";

export default function MessageForm() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  // Fetch messages when page loads
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/messages");
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3001/api/messages", { text });
      setText("");
      fetchMessages(); // refresh list after sending
    } catch {
      alert("Failed to send message");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Messages</h1>

      <form onSubmit={sendMessage} className="flex flex-col gap-3 w-80">
        <textarea
          className="border p-2 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit" className="bg-blue-500 text-white py-2 rounded">
          Send
        </button>
      </form>

      <div className="mt-6 w-80">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className="bg-white border rounded p-2 mb-2 shadow-sm text-left"
          >
            {msg.text}
          </div>
        ))}
      </div>
    </div>
  );
}
