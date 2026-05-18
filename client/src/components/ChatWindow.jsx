export default function ChatWindow({ messages }) {
  return (
    <div className="chat-window">
      {messages.length === 0 && (
        <p className="empty-state">Send a layout instruction to update the output.</p>
      )}

      {messages.map((m, i) => (
        <div key={i} className={`message ${m.role}`}>
          <b>{m.role}:</b> {m.text}
        </div>
      ))}
    </div>
  );
}
