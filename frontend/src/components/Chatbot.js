import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaMicrophone, FaPaperPlane, FaTimes, FaRobot, FaVolumeUp } from "react-icons/fa";

const Chatbot = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // Send message
  const sendMessage = async () => {
    if (!query.trim()) return;

    const userMessage = { type: "user", text: query, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setQuery("");
    setIsTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chatbot", {
        query
      });

      const botMessage = { type: "bot", text: res.data.response, timestamp: new Date() };
      setMessages(prev => [...prev, botMessage]);

      speak(res.data.response); // 🔊 speak response

    } catch (err) {
      console.error(err);
      const errorMessage = { type: "bot", text: "Sorry, I'm having trouble connecting. Please try again.", timestamp: new Date() };
      setMessages(prev => [...prev, errorMessage]);
    }
    setIsTyping(false);
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  // 🎤 Voice to Text
  const startListening = () => {
    if (!window.webkitSpeechRecognition) {
      alert("Speech recognition is not supported in your browser");
      return;
    }
    
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      console.log("Listening started...");
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
    };
    
    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
    };
    
    recognition.start();
  };

  // 🔊 Text to Speech
  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 0.9;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  };

  // Clear chat history
  const clearChat = () => {
    setMessages([]);
  };

  // Welcome message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = {
        type: "bot",
        text: "Hello! I'm your AI assistant for government schemes. How can I help you today?",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button onClick={() => setIsOpen(true)} style={styles.chatToggle}>
          <div style={styles.toggleContent}>
            <FaRobot style={styles.toggleIcon} />
            <span style={styles.toggleText}>Ask AI</span>
            <div style={styles.pulseDot}></div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div style={styles.container}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.headerLeft}>
              <div style={styles.avatar}>
                <FaRobot />
              </div>
              <div style={styles.headerInfo}>
                <h3 style={styles.title}>Scheme Assistant</h3>
                <p style={styles.status}>Online • Ready to help</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={styles.closeButton}>
              <FaTimes />
            </button>
          </div>

          {/* Messages Area */}
          <div style={styles.chatBox}>
            {messages.map((msg, i) => (
              <div key={i} style={msg.type === "user" ? styles.userMessage : styles.botMessage}>
                <div style={msg.type === "user" ? styles.userAvatar : styles.botAvatar}>
                  {msg.type === "user" ? "👤" : <FaRobot />}
                </div>
                <div style={msg.type === "user" ? styles.userBubble : styles.botBubble}>
                  <div style={styles.messageText}>{msg.text}</div>
                  <div style={styles.timestamp}>
                    {msg.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={styles.botMessage}>
                <div style={styles.botAvatar}>
                  <FaRobot />
                </div>
                <div style={styles.typingBubble}>
                  <div style={styles.typingDot}></div>
                  <div style={styles.typingDot}></div>
                  <div style={styles.typingDot}></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div style={styles.inputContainer}>
            <div style={styles.inputWrapper}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about schemes..."
                style={styles.input}
              />
              <button onClick={startListening} style={styles.voiceButton} title="Voice Input">
                <FaMicrophone />
              </button>
              <button onClick={sendMessage} style={styles.sendButton} title="Send Message">
                <FaPaperPlane />
              </button>
            </div>
            {messages.length > 0 && (
              <button onClick={clearChat} style={styles.clearButton}>
                Clear Chat
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

const styles = {
  // Chat Toggle Button
  chatToggle: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 1000,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    borderRadius: "50px",
    padding: "12px 24px",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
    transition: "all 0.3s ease",
    animation: "float 2s ease-in-out infinite"
  },
  toggleContent: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "white"
  },
  toggleIcon: {
    fontSize: "20px"
  },
  toggleText: {
    fontSize: "14px",
    fontWeight: "600"
  },
  pulseDot: {
    width: "8px",
    height: "8px",
    background: "#4ade80",
    borderRadius: "50%",
    animation: "pulse 1.5s ease-in-out infinite"
  },

  // Chat Window
  container: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "380px",
    height: "550px",
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 1000,
    animation: "slideUp 0.3s ease-out",
    fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif"
  },

  // Header
  header: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "16px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  avatar: {
    width: "40px",
    height: "40px",
    background: "rgba(255, 255, 255, 0.2)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    color: "white"
  },
  headerInfo: {
    display: "flex",
    flexDirection: "column"
  },
  title: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "600",
    color: "white"
  },
  status: {
    margin: "4px 0 0 0",
    fontSize: "11px",
    color: "rgba(255, 255, 255, 0.8)"
  },
  closeButton: {
    background: "rgba(255, 255, 255, 0.2)",
    border: "none",
    borderRadius: "50%",
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "white",
    transition: "all 0.2s ease"
  },

  // Chat Box
  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: "16px",
    background: "#f8f9fa",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  // User Message
  userMessage: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "8px"
  },
  userAvatar: {
    width: "32px",
    height: "32px",
    background: "#667eea",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    order: 2
  },
  userBubble: {
    maxWidth: "70%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "10px 14px",
    borderRadius: "18px",
    borderBottomRightRadius: "4px",
    color: "white"
  },

  // Bot Message
  botMessage: {
    display: "flex",
    gap: "8px"
  },
  botAvatar: {
    width: "32px",
    height: "32px",
    background: "#e8eaff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    color: "#667eea"
  },
  botBubble: {
    maxWidth: "70%",
    background: "white",
    padding: "10px 14px",
    borderRadius: "18px",
    borderBottomLeftRadius: "4px",
    color: "#2d3748",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)"
  },
  messageText: {
    fontSize: "13px",
    lineHeight: "1.5",
    wordWrap: "break-word"
  },
  timestamp: {
    fontSize: "9px",
    marginTop: "4px",
    opacity: 0.6
  },

  // Typing Indicator
  typingBubble: {
    background: "white",
    padding: "12px 16px",
    borderRadius: "18px",
    borderBottomLeftRadius: "4px",
    display: "flex",
    gap: "4px",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)"
  },
  typingDot: {
    width: "6px",
    height: "6px",
    background: "#94a3b8",
    borderRadius: "50%",
    animation: "typing 1.4s infinite ease-in-out"
  },

  // Input Area
  inputContainer: {
    padding: "16px",
    background: "white",
    borderTop: "1px solid #e2e8f0"
  },
  inputWrapper: {
    display: "flex",
    gap: "8px",
    marginBottom: "8px"
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    border: "2px solid #e2e8f0",
    borderRadius: "25px",
    fontSize: "13px",
    outline: "none",
    transition: "all 0.2s ease",
    fontFamily: "inherit"
  },
  voiceButton: {
    background: "#f1f5f9",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#64748b",
    transition: "all 0.2s ease"
  },
  sendButton: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "white",
    transition: "all 0.2s ease"
  },
  clearButton: {
    background: "transparent",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    padding: "6px 12px",
    fontSize: "11px",
    cursor: "pointer",
    color: "#64748b",
    transition: "all 0.2s ease",
    width: "100%"
  }
};

// Add CSS animations
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-5px);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.5;
      transform: scale(1.2);
    }
  }
  
  @keyframes typing {
    0%, 60%, 100% {
      transform: translateY(0);
      opacity: 0.4;
    }
    30% {
      transform: translateY(-6px);
      opacity: 1;
    }
  }
  
  .typing-dot:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  .typing-dot:nth-child(3) {
    animation-delay: 0.4s;
  }
  
  button:hover {
    transform: scale(1.05);
  }
  
  button:active {
    transform: scale(0.95);
  }
  
  input:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  ::-webkit-scrollbar {
    width: 6px;
  }
  
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 3px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
`;

document.head.appendChild(styleSheet);

export default Chatbot;