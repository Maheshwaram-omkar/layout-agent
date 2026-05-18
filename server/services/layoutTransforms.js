function buildRoleMap(layout) {
  const map = {};

  for (let id in layout.nodes) {
    const node = layout.nodes[id];

    if (node.type === 'text' && node.data?.content?.includes('Luxury')) {
      map.headline = id;
    }

    if (node.name === 'Product.png') {
      map.product = id;
    }
  }

  return map;
}

export function applyActions(layout, actions) {
  const newLayout = structuredClone(layout);
  const roleMap = buildRoleMap(newLayout);

  actions.forEach((a) => {
    const id = roleMap[a.target];
    if (!id) return;

    if (a.action === 'moveNode') {
      newLayout.nodes[id].y = a.position?.y ?? newLayout.nodes[id].y;
    }

    if (a.action === 'scaleNode') {
      newLayout.nodes[id].width *= a.factor;
      newLayout.nodes[id].height *= a.factor;
    }

    if (a.action === 'resizeArtboard') {
      const artboard = Object.values(newLayout.nodes).find(n => n.type === 'artboard');
      if (artboard) artboard.height = 1920;
    }
  });

  return newLayout;
}
