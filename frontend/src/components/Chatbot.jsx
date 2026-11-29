import { useEffect, useState, useRef } from "react";
import {
  FaEnvelope,
  FaExpandAlt,
  FaMinus,
  FaPaperPlane,
  FaRedo,
  FaTimes,
} from "react-icons/fa";
import { getKnownAnswer, CONTACT_EMAIL } from '../data/knownAnswers';
function AssistantMark({className=''}) { return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="5" y="7" width="35" height="27" rx="9" stroke="currentColor" strokeWidth="2"/><path d="M14 34v7l9-7M29 15l1.8 4.2L35 21l-4.2 1.8L29 27l-1.8-4.2L23 21l4.2-1.8L29 15Z" fill="currentColor"/></svg>; }
function ChatAvatar({small=false}) { return <span className={`chat-avatar${small ? ' chat-avatar-small' : ''}`} aria-hidden="true"><img src="/media/profile.jpeg" alt=""/><span className="chat-avatar-spark"><AssistantMark/></span></span>; }

const starterPrompts = [
  "Can Vinodh build a website or web app for me?",
  "What AI projects does Vinodh take on?",
  "What has Vinodh built at Oracle and Deloitte?",
  "How can I book career guidance?",
];

const chatbotApiUrl = "/api/chatbot";

const renderInline = (text) =>
  text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s<>]+)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index} className="chat-strong">{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part)) {
      const url = part.replace(/[.,!?;)]+$/, '');
      return <span key={index}><a className="chat-answer-link" href={url} target="_blank" rel="noopener noreferrer">{url}</a>{part.slice(url.length)}</span>;
    }
    return part;
  });

const ChatMessageText = ({ text }) => {
  const lines = String(text)
    .replace(/([^\n])\s+\*\s+(?=\*\*)/g, "$1\n* ")
    .split(/\n/);
  const blocks = [];

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    const bullet = trimmed.match(/^[-*]\s+(.+)$/);
    const numbered = trimmed.match(/^\d+[.)]\s+(.+)$/);
    const heading = trimmed.match(/^#{1,3}\s+(.+)$/);
    const type = bullet ? "ul" : numbered ? "ol" : heading ? "heading" : "paragraph";
    const content = bullet?.[1] || numbered?.[1] || heading?.[1] || trimmed;
    const previous = blocks[blocks.length - 1];

    if ((type === "ul" || type === "ol") && previous?.type === type) {
      previous.items.push(content);
    } else {
      blocks.push(type === "ul" || type === "ol"
        ? { type, items: [content] }
        : { type, content });
    }
  });

  return (
    <div className="chat-message-text">
      {blocks.map((block, index) => {
        if (block.type === "ul" || block.type === "ol") {
          const List = block.type;
          return (
            <List key={index}>
              {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
            </List>
          );
        }
        if (block.type === "heading") {
          return <h3 key={index}>{renderInline(block.content)}</h3>;
        }
        return <p key={index}>{renderInline(block.content)}</p>;
      })}
    </div>
  );
};

const getChatSessionId = () => {
  const key = "vinodh-chat-session-id";
  const existingSessionId = window.sessionStorage.getItem(key);
  if (existingSessionId) return existingSessionId;

  const newSessionId =
    window.crypto?.randomUUID?.() ||
    `portfolio-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  window.sessionStorage.setItem(key, newSessionId);
  return newSessionId;
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const [windowState, setWindowState] = useState("default");
  const [showMinimizeNotification, setShowMinimizeNotification] = useState(false);
  const [hasNewReply, setHasNewReply] = useState(false);
  const modalRef = useRef(null);
  const conversationRef = useRef(null);

  useEffect(() => {
    if (open) {
      setChat([
        {
          from: "bot",
          text: "Hi, I’m Vinodh’s portfolio assistant. Ask me about websites, apps, AI projects, guest lectures, or career guidance.",
        },
      ]);
      setShowInput(true);
      setShowCloseConfirm(false);
      setWindowState("default");
      setHasNewReply(false);
    } else {
      setShowInput(false);
      setInput("");
      setLoading(false);
      setShowCloseConfirm(false);
      setWindowState("default");
      setShowMinimizeNotification(false);
    }
  }, [open]);

  useEffect(() => {
    if (showCloseConfirm && modalRef.current) {
      modalRef.current.focus();
    }
  }, [showCloseConfirm]);

  useEffect(() => {
    if (windowState === "minimized" && chat.some((msg) => msg.from === "user")) {
      setShowMinimizeNotification(true);
      const timer = setTimeout(() => {
        setShowMinimizeNotification(false);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setShowMinimizeNotification(false);
    }
  }, [windowState, chat]);

  useEffect(() => {
    if (!open || windowState === "minimized") return;
    const pane = conversationRef.current;
    if (pane) pane.scrollTop = pane.scrollHeight;
  }, [chat, loading, open, windowState]);

  const openChat = () => {
    setOpen(true);
    setHasNewReply(false);
  };

  const requestCloseChat = () => {
    if (chat.length === 1 && chat[0].from === "bot") {
      confirmClose();
    } else {
      setShowCloseConfirm(true);
    }
  };

  const cancelClose = () => setShowCloseConfirm(false);

  const confirmClose = () => {
    setOpen(false);
    setChat([]);
    setShowCloseConfirm(false);
  };

  const toggleWindowState = () => {
    if (windowState === "minimized") {
      setWindowState("default");
      setHasNewReply(false);
    } else {
      setWindowState("minimized");
    }
  };

  const sendQuestion = async (question) => {
    if (!question.trim()) return;

    setChat((prev) => [...prev, { from: "user", text: question }]);
    setInput("");
    setLoading(true);
    setHasNewReply(false);

    const directAnswer = getKnownAnswer(question);
    if (directAnswer) {
      setChat((prev) => [...prev, { from: "bot", text: directAnswer }]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(chatbotApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, sessionId: getChatSessionId() }),
      });

      if (!response.ok) throw new Error("Server error");

      const data = await response.json();
      setChat((prev) => [
        ...prev,
        { from: "bot", text: data.reply || "Sorry, I couldn't find an answer." },
      ]);

      if (windowState === "minimized") {
        setHasNewReply(true);
      }
    } catch (error) {
      console.error("Chatbot API error:", error);
      setChat((prev) => [
        ...prev,
        { from: "bot", text: "I could not reach the assistant service right now. Please try again in a moment or contact Vinodh directly." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setChat([
      {
        from: "bot",
        text: "Fresh conversation started. Ask about Vinodh's freelance projects, engineering work, guest lectures, or career guidance.",
      },
    ]);
    setInput("");
    setShowInput(true);
    setShowCloseConfirm(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading && input.trim()) {
      e.preventDefault();
      sendQuestion(input);
    }
  };

  return (
    <>
      {showMinimizeNotification && (
        <div className="fixed bottom-28 right-4 sm:right-6 rounded-2xl border border-cyan-300/25 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-cyan-100 shadow-[0_18px_60px_rgba(8,145,178,0.28)] backdrop-blur-xl z-60 animate-fade-in-up">
          Assistant minimized. Open it to continue.
        </div>
      )}

      {hasNewReply && windowState === "minimized" && (
        <div className="fixed bottom-36 right-4 sm:right-6 rounded-2xl border border-emerald-300/25 bg-slate-950/90 px-4 py-3 text-sm font-semibold text-emerald-100 shadow-[0_18px_60px_rgba(16,185,129,0.22)] backdrop-blur-xl z-60 animate-fade-in-up">
          New assistant reply available.
        </div>
      )}

      <button
        onClick={open ? requestCloseChat : openChat}
        className={`chat-launcher fixed bottom-5 right-4 sm:bottom-6 sm:right-6 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full z-50 transition-transform duration-300 ease-out hover:-translate-y-1 ${open ? 'chat-launcher-hidden' : ''}
          ${hasNewReply ? "animate-bounce ring-2 ring-emerald-100" : ""}
        `}
        aria-label="Open Vinodh's portfolio assistant"
      >
        <ChatAvatar small /><span className="chat-launcher-copy"><strong>Ask Vinodh’s assistant</strong><small>Web · AI · Guidance</small></span>
        {hasNewReply && (
          <span className="absolute right-1 top-1 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-red-500" />
        )}
      </button>

      {open && (
        <div
          className={`chat-window fixed flex flex-col overflow-hidden z-50 animate-fade-in-slide-up ${windowState === "minimized" ? 'is-minimized' : ''}`}
          aria-label="Vinodh's portfolio assistant"
        >
          <div className="chat-header">
            <div className="chat-header-identity">
              <ChatAvatar />
              <div>
                <span className="chat-eyebrow">PORTFOLIO ASSISTANT</span>
                <p className="chat-header-title">Ask Vinodh</p>
                <p className="chat-header-subtitle">Web · Apps · AI · Guidance</p>
              </div>
            </div>
            <div className="chat-header-actions">
              <button
                onClick={toggleWindowState}
                className="chat-icon-button"
                aria-label={windowState === "minimized" ? "Restore chat" : "Minimize chat"}
                disabled={showCloseConfirm}
              >
                {windowState === "minimized" ? <FaExpandAlt /> : <FaMinus />}
              </button>
              <button
                onClick={requestCloseChat}
                className="chat-icon-button"
                aria-label="Close chat"
                disabled={showCloseConfirm}
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {windowState !== "minimized" && (
            <div ref={conversationRef} role="log" aria-label="Conversation" aria-live="polite" className={`chat-conversation custom-scrollbar ${showCloseConfirm ? 'is-locked' : ''}`}>
              {chat.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chat-message animate-fade-in-up ${msg.from === "user" ? "from-user" : "from-assistant"}`}
                >
                  {msg.from === "bot" && <ChatAvatar small />}
                  <div
                    className={`chat-bubble ${msg.from === "user" ? 'chat-bubble-user' : 'chat-bubble-assistant'}`}
                  >
                    {msg.from === "bot" ? <ChatMessageText text={msg.text} /> : <p>{msg.text}</p>}
                  </div>
                </div>
              ))}

              {chat.length === 1 && !loading && (
                <div className="chat-starters" aria-label="Suggested questions">
                  <span>START WITH A QUESTION</span>
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendQuestion(prompt)}
                    >
                      <span>{prompt}</span><b aria-hidden="true">↗</b>
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="chat-thinking" role="status">
                  <span className="chat-thinking-dots"><i/><i/><i/></span>
                  <span>Looking through Vinodh’s work…</span>
                </div>
              )}

              {showCloseConfirm && (
                <div
                  ref={modalRef}
                  tabIndex={-1}
                  className="chat-confirm"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="confirm-close-title"
                >
                  <p id="confirm-close-title">
                    Close this assistant thread? <br />
                    Your questions and answers will be cleared.
                  </p>
                  <div className="chat-confirm-actions">
                    <button
                      onClick={confirmClose}
                      className="chat-confirm-close"
                      autoFocus
                    >
                      Close
                    </button>
                    <button
                      onClick={cancelClose}
                      className="chat-confirm-cancel"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {windowState !== "minimized" && showInput && !showCloseConfirm && (
            <div className="chat-composer">
              <input
                type="text"
                aria-label="Ask about Vinodh's work"
                placeholder="Ask about Vinodh's work..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
              />
              <button
                onClick={() => sendQuestion(input)}
                disabled={loading || !input.trim()}
                aria-label="Send message"
              >
                <FaPaperPlane />
              </button>
            </div>
          )}

          {windowState !== "minimized" && !showCloseConfirm && (
            <div className="chat-footer">
              <button onClick={handleClear}><FaRedo aria-hidden="true"/> Clear thread</button>
              <a href={`mailto:${CONTACT_EMAIL}`}><FaEnvelope aria-hidden="true"/> Email Vinodh <span aria-hidden="true">↗</span></a>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Chatbot;
