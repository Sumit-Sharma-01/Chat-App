import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => socket.off("receive_message");
  }, []);

  const sendMessage = () => {
    if (message.trim()) {
      const newMsg = {
        text: message,
        time: new Date().toLocaleTimeString(),
      };
      socket.emit("send_message", newMsg);
      setMessage("");
    }
  };

  return (
    <div className="chat-container" style={styles.container}>
      <h2>💬 Real-Time Chat</h2>
      <div style={styles.chatBox}>
        {chat.map((msg, idx) => (
          <p key={idx}>
            <b>{msg.time}</b>: {msg.text}
          </p>
        ))}
      </div>
      <div style={styles.inputRow}>
        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.button}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  container: { width: 400, margin: "50px auto", fontFamily: "Arial" },
  chatBox: {
    height: 300,
    border: "1px solid #ccc",
    borderRadius: 8,
    padding: 10,
    overflowY: "scroll",
  },
  inputRow: { display: "flex", marginTop: 10 },
  input: { flex: 1, padding: 8, borderRadius: 4, border: "1px solid #ccc" },
  button: {
    marginLeft: 10,
    padding: "8px 16px",
    borderRadius: 4,
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },
};

export default App;
