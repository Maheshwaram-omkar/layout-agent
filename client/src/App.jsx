import './App.css';
import ChatInput from './components/ChatInput.jsx';
import ChatWindow from './components/ChatWindow.jsx';
import JsonViewer from './components/JsonViewer.jsx';
import WireframePreview from './components/WireframePreview.jsx';
import initialLayout from './data/initialLayout.json';
import useLayoutAgent from './books/useLayoutAgent.js';

export default function App() {
  const {
    messages,
    layout,
    loading,
    error,
    sendMessage,
    reset
  } = useLayoutAgent(initialLayout);

  return (
    <main className="app-shell">
      <aside className="chat-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Layout Agent</p>
            <h1>Wireframe output</h1>
          </div>
          <button type="button" className="secondary-button" onClick={reset}>
            Reset
          </button>
        </div>

        <ChatWindow messages={messages} />
        {error && <p className="error-text">{error}</p>}

        <div className="input-row">
          <ChatInput onSend={sendMessage} disabled={loading} />
          {loading && <span className="status-text">Thinking...</span>}
        </div>
      </aside>

      <section className="output-panel">
        <div className="output-header">
          <div>
            <p className="eyebrow">Preview</p>
            <h2>Current layout</h2>
          </div>
        </div>

        <div className="preview-stage">
          <WireframePreview layout={layout} />
        </div>

        <details className="json-panel">
          <summary>Layout JSON</summary>
          <JsonViewer data={layout} />
        </details>
      </section>
    </main>
  );
}
