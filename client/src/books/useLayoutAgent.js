import { useCallback, useState } from 'react';

export default function useLayoutAgent(initialLayout) {
  const [messages, setMessages] = useState([]);
  const [layout, setLayout] = useState(initialLayout);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (text) => {
    if (!text) return;
    setLoading(true);
    setError(null);

    // optimistic add user message
    setMessages(prev => [...prev, { role: 'user', text }]);

    try {
      const res = await fetch('http://127.0.0.1:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, layout })
      }).catch(() => {
        throw new Error('Cannot reach the backend. Start the server with: node index.js');
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || `HTTP ${res.status}`);
      }

      const data = await res.json();

      // append bot message + update layout
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: JSON.stringify(data.actions) }
      ]);

      if (data.updatedLayout) {
        setLayout(data.updatedLayout);
      }
    } catch (e) {
      const message = e.message || 'Request failed';
      setError(message);
      setMessages(prev => [
        ...prev,
        { role: 'bot', text: message }
      ]);
    } finally {
      setLoading(false);
    }
  }, [layout]);

  const reset = useCallback(() => {
    setMessages([]);
    setLayout(initialLayout);
    setError(null);
  }, [initialLayout]);

  return {
    messages,
    layout,
    loading,
    error,
    sendMessage,
    reset
  };
}
