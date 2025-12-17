
'use client'
import axios from 'axios';
import { useState, useRef, useEffect, KeyboardEvent } from "react";

type Message = {
  sender: "user" | "bot";
  text: string;
};

function QAChatbot() {
  const [Loading,setLoading]= useState(false)
  
  const [messages, setMessages] = useState<Message[]>([
    { sender: "bot", text: "Hello! Ask me anything." },
  ]);
  const [userInput, setUserInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const chatRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = async (): Promise<void> => {
    const messageContent = userInput.trim();
    if (!messageContent) return;

    // Add user message to chat immediately
    setMessages(prev => [...prev, { sender: 'user', text: messageContent }]);
    setUserInput('');  // Clear input immediately
    setLoading(true);

    try {
      const result = await axios.post('/api/ai-career-chat-agent', {
        userInput: messageContent
      });
      
      // Add bot response to chat
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: result.data.response || 'I received your message!' 
      }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { 
        sender: 'bot', 
        text: 'Sorry, there was an error processing your message.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  // Auto-scroll
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div style={styles.body}>
      <header style={styles.header}>
        <h1>AI Q&A Chatbot</h1>
      </header>

      <div style={styles.chatContainer} ref={chatRef}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              ...(msg.sender === "user"
                ? styles.userMessage
                : styles.botMessage),
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputArea}>
        <input
          style={styles.input}
          type="text"
          placeholder="Type your question..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button style={styles.button} onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

/* ================== STYLES ================== */

const styles: Record<string, React.CSSProperties> = {
  body: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#000",
    color: "#fff",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    backgroundColor: "#121212",
    padding: "10px",
    textAlign: "center",
    borderBottom: "1px solid #333",
  },
  chatContainer: {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },
  message: {
    margin: "10px 0",
    padding: "10px",
    borderRadius: "10px",
    maxWidth: "70%",
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#00D4FF",
    color: "#000",
  },
  botMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#333",
  },
  inputArea: {
    display: "flex",
    padding: "10px",
    backgroundColor: "#121212",
    borderTop: "1px solid #333",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#222",
    color: "#fff",
    outline: "none",
  },
  button: {
    padding: "10px 15px",
    marginLeft: "10px",
    backgroundColor: "#00D4FF",
    color: "#000",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default QAChatbot;
