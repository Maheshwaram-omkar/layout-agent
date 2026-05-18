import { useState } from 'react';
import ChatWindow from './components/ChatWindow.jsx';
import ChatInput from './components/ChatInput.jsx';
import JsonViewer from './components/JsonViewer.jsx';
import initialLayout from './data/initialLayout.json';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [layout, setLayout] = useState(initialLayout);

  const sendMessage = async (text) => {
    const res = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, layout })
    });

    const data = await res.json();

    setMessages(prev => [
      ...prev,
      { role: 'user', text },
      { role: 'bot', text: JSON.stringify(data.actions) }
    ]);

    setLayout(data.updatedLayout);
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '40%' }}>
        <ChatWindow messages={messages} />
        <ChatInput onSend={sendMessage} />
      </div>
      <div style={{ width: '60%', overflow: 'scroll' }}>
        <JsonViewer data={layout} />
      </div>
    </div>
  );
}