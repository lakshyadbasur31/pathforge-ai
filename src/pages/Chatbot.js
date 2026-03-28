import React, { useState } from "react";

function Chatbot({ goBack }) {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { role: "user", text: message }];
    setChat(newChat);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      setChat([
        ...newChat,
        { role: "bot", text: data.reply }
      ]);

    } catch (error) {
      console.error(error);

      setChat([
        ...newChat,
        {
          role: "bot",
          text: "AI not responding 😢"
        }
      ]);
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      
     

      <h2>🤖 AI Tutor Chatbot</h2>

      <div style={styles.chatBox}>
        {chat.map((c, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              alignSelf: c.role === "user" ? "flex-end" : "flex-start",
              background: c.role === "user" ? "#007bff" : "#e4e6eb",
              color: c.role === "user" ? "white" : "black"
            }}
          >
            {c.text}
          </div>
        ))}
      </div>

      {loading && <p>Typing...</p>}

      <div style={styles.inputArea}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          style={styles.input}
        />

        <button onClick={sendMessage} style={styles.send}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    background: "#f4f6f8",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column"
  },
  chatBox: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "20px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    overflowY: "auto",
    maxHeight: "400px"
  },
  message: {
    padding: "10px",
    borderRadius: "10px",
    maxWidth: "70%"
  },
  inputArea: {
    display: "flex",
    marginTop: "20px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  send: {
    padding: "10px",
    marginLeft: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px"
  },
  back: {
    marginBottom: "20px",
    padding: "10px",
    background: "black",
    color: "white",
    border: "none",
    borderRadius: "5px"
  }
};

export default Chatbot;