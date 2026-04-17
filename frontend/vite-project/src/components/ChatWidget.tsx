import { useState, useRef, useEffect } from "react";
import { useChat } from "../useChat";

const SUGGESTED_QUESTIONS = [
  "What services do you offer?",
  "Tell me about your AI projects",
  "What's your tech stack?",
  "How do I hire you?",
];

const ChatWidget = () => {
  const [open, setOpen]       = useState(false);
  const [input, setInput]     = useState("");
  const [started, setStarted] = useState(false);
  const bottomRef             = useRef<HTMLDivElement>(null);
  const inputRef              = useRef<HTMLInputElement>(null);

  const { messages, streaming, error, sendMessage } = useChat();

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || streaming) return;
    setInput("");
    setStarted(true);
    await sendMessage(content);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* ── Styles ─────────────────────────────────────────── */}
      <style>{`
        .cw-bubble {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 200;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: var(--accent);
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 0 rgba(0,229,160,0.4);
          transition: transform 0.2s, box-shadow 0.2s;
          animation: cw-ring 3s ease-in-out infinite;
        }
        .cw-bubble:hover {
          transform: scale(1.08);
          box-shadow: 0 8px 32px rgba(0,229,160,0.35);
          animation: none;
        }
        @keyframes cw-ring {
          0%,100% { box-shadow: 0 0 0 0 rgba(0,229,160,0.35); }
          50%      { box-shadow: 0 0 0 10px rgba(0,229,160,0); }
        }
        .cw-bubble svg { transition: transform 0.25s; }
        .cw-bubble.open svg { transform: rotate(45deg); }

        .cw-panel {
          position: fixed;
          bottom: 92px;
          right: 28px;
          z-index: 200;
          width: 360px;
          max-height: 540px;
          display: flex;
          flex-direction: column;
          background: #0d1117;
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,229,160,0.08);
          transform-origin: bottom right;
          animation: cw-in 0.22s cubic-bezier(0.34,1.56,0.64,1) both;
        }
        @keyframes cw-in {
          from { opacity: 0; transform: scale(0.88) translateY(12px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }

        .cw-header {
          padding: 14px 18px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          background: #0f1319;
        }
        .cw-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          flex-shrink: 0;
        }
        .cw-header-info { flex: 1; }
        .cw-header-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 13px;
          color: var(--text);
          line-height: 1.2;
        }
        .cw-header-status {
          font-size: 10px;
          color: var(--accent);
          letter-spacing: 0.06em;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .cw-status-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--accent);
          animation: cw-pulse 2s infinite;
        }
        @keyframes cw-pulse {
          0%,100% { opacity: 1; } 50% { opacity: 0.4; }
        }

        .cw-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          scrollbar-width: thin;
          scrollbar-color: var(--border) transparent;
        }

        /* Welcome screen */
        .cw-welcome {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 12px 8px 4px;
          gap: 10px;
        }
        .cw-welcome-icon {
          width: 48px; height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(0,229,160,0.15), rgba(91,143,255,0.15));
          border: 1px solid rgba(0,229,160,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }
        .cw-welcome-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 15px;
          color: var(--text);
        }
        .cw-welcome-sub {
          font-size: 12px;
          color: var(--muted);
          line-height: 1.6;
        }
        .cw-suggestions {
          display: flex;
          flex-direction: column;
          gap: 6px;
          width: 100%;
          margin-top: 4px;
        }
        .cw-suggestion {
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 9px 12px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: var(--muted);
          cursor: pointer;
          text-align: left;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .cw-suggestion:hover {
          border-color: rgba(0,229,160,0.35);
          color: var(--accent);
          background: rgba(0,229,160,0.04);
        }

        /* Message bubbles */
        .cw-msg {
          display: flex;
          gap: 8px;
          align-items: flex-end;
        }
        .cw-msg.user { flex-direction: row-reverse; }
        .cw-msg-body {
          max-width: 78%;
          padding: 10px 13px;
          border-radius: 10px;
          font-size: 12.5px;
          line-height: 1.65;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .cw-msg.assistant .cw-msg-body {
          background: #161c26;
          border: 1px solid var(--border);
          color: var(--text);
          border-bottom-left-radius: 3px;
        }
        .cw-msg.user .cw-msg-body {
          background: var(--accent);
          color: #000;
          border-bottom-right-radius: 3px;
        }
        .cw-msg-mini-avatar {
          width: 22px; height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          flex-shrink: 0;
        }

        /* Typing indicator */
        .cw-typing {
          display: flex;
          gap: 4px;
          align-items: center;
          padding: 10px 14px;
        }
        .cw-typing span {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--muted);
          animation: cw-bounce 1.2s ease-in-out infinite;
        }
        .cw-typing span:nth-child(2) { animation-delay: 0.2s; }
        .cw-typing span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes cw-bounce {
          0%,80%,100% { transform: translateY(0); opacity: 0.4; }
          40%          { transform: translateY(-5px); opacity: 1; }
        }

        .cw-error {
          font-size: 11px;
          color: #ff6b6b;
          text-align: center;
          padding: 4px 0;
        }

        .cw-footer {
          padding: 12px;
          border-top: 1px solid var(--border);
          display: flex;
          gap: 8px;
          flex-shrink: 0;
          background: #0f1319;
        }
        .cw-input {
          flex: 1;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 9px 12px;
          color: var(--text);
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          outline: none;
          transition: border-color 0.2s;
          resize: none;
        }
        .cw-input:focus { border-color: rgba(0,229,160,0.4); }
        .cw-input::placeholder { color: var(--muted); }
        .cw-send {
          width: 36px; height: 36px;
          border-radius: 6px;
          background: var(--accent);
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: opacity 0.2s, transform 0.15s;
          align-self: flex-end;
        }
        .cw-send:hover:not(:disabled) { opacity: 0.85; transform: scale(1.05); }
        .cw-send:disabled { opacity: 0.4; cursor: default; }

        @media (max-width: 480px) {
          .cw-panel { width: calc(100vw - 32px); right: 16px; bottom: 80px; }
          .cw-bubble { right: 16px; bottom: 16px; }
        }
      `}</style>

      {/* ── Toggle Bubble ───────────────────────────────────── */}
      <button
        className={`cw-bubble${open ? " open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {open ? (
            /* X icon */
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            /* Chat icon */
            <>
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </>
          )}
        </svg>
      </button>

      {/* ── Chat Panel ──────────────────────────────────────── */}
      {open && (
        <div className="cw-panel" role="dialog" aria-label="Chat with Devin's assistant">

          {/* Header */}
          <div className="cw-header">
            <div className="cw-avatar">⚡</div>
            <div className="cw-header-info">
              <div className="cw-header-name">Devin's Assistant</div>
              <div className="cw-header-status">
                <span className="cw-status-dot" />
                Online — ask me anything
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="cw-messages">
            {!started ? (
              <div className="cw-welcome">
                <div className="cw-welcome-icon">👋</div>
                <div className="cw-welcome-title">Hey, I'm Devin's AI</div>
                <p className="cw-welcome-sub">
                  Ask me about his services, projects, or how to start working together.
                </p>
                <div className="cw-suggestions">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      className="cw-suggestion"
                      onClick={() => handleSend(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`cw-msg ${msg.role}`}>
                  {msg.role === "assistant" && (
                    <div className="cw-msg-mini-avatar">⚡</div>
                  )}
                  <div className="cw-msg-body">
                    {msg.content || (
                      streaming && i === messages.length - 1 ? (
                        <div className="cw-typing">
                          <span /><span /><span />
                        </div>
                      ) : null
                    )}
                  </div>
                </div>
              ))
            )}
            {error && <div className="cw-error">{error}</div>}
            <div ref={bottomRef} />
          </div>

          {/* Input footer */}
          <div className="cw-footer">
            <input
              ref={inputRef}
              className="cw-input"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={streaming}
            />
            <button
              className="cw-send"
              onClick={() => handleSend()}
              disabled={!input.trim() || streaming}
              aria-label="Send"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>

        </div>
      )}
    </>
  );
};

export default ChatWidget;
