import { useState } from 'react';

export default function ChatInput({ onSend, disabled = false }) {
  const [text, setText] = useState('');

  const submit = () => {
    const message = text.trim();
    if (!message || disabled) return;
    onSend(message);
    setText('');
  };

  return (
    <div className="chat-input">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        disabled={disabled}
        placeholder="Move the headline down, scale the product, resize for story..."
      />
      <button type="button" onClick={submit} disabled={disabled || !text.trim()}>
        Send
      </button>
    </div>
  );
}
