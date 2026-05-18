export default function MessageBubble({ role, text }) {
  const isUser = role === 'user';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: 10
      }}
    >
      <div
        style={{
          maxWidth: '70%',
          padding: '10px 14px',
          borderRadius: 12,
          background: isUser ? '#4f46e5' : '#e5e7eb',
          color: isUser ? '#ffffff' : '#111827',
          whiteSpace: 'pre-wrap',
          fontSize: 14,
          lineHeight: 1.4
        }}
      >
        {text}
      </div>
    </div>
  );
}