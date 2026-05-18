export default function WireframePreview({ layout }) {
  if (!layout || !layout.nodes) {
    return <div className="preview-empty">No layout data.</div>;
  }

  const rootId = layout.rootNodes?.[0];
  const artboard = layout.nodes[rootId] || Object.values(layout.nodes).find(n => n.type === 'artboard');

  if (!artboard) {
    return <div className="preview-empty">No artboard found.</div>;
  }

  const children = artboard.children || [];

  return (
    <div
      style={{
        position: 'relative',
        width: artboard.width,
        height: artboard.height,
        border: '1px solid #ccc',
        background: '#fff',
        margin: '0 auto'
      }}
    >
      {children.map((id) => {
        const node = layout.nodes[id];
        if (!node) return null;

        const baseStyle = {
          position: 'absolute',
          left: node.x,
          top: node.y,
          width: node.width,
          height: node.height,
          border: '1px dashed #999',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 10,
          overflow: 'hidden'
        };

        if (node.type === 'text') {
          return (
            <div key={id} style={{ ...baseStyle, background: '#fef3c7' }}>
              {node.data?.content}
            </div>
          );
        }

        if (node.type === 'image') {
          return (
            <div key={id} style={{ ...baseStyle, background: '#dbeafe' }}>
              IMG
            </div>
          );
        }

        if (node.type === 'shape') {
          return (
            <div key={id} style={{ ...baseStyle, background: '#dcfce7' }}>
              SHAPE
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
