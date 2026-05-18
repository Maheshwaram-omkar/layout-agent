export function validateActions(actions) {
  if (!Array.isArray(actions)) return false;

  const validActions = ['moveNode', 'scaleNode', 'resizeArtboard'];
  const validTargets = ['headline', 'subtext', 'product', 'cta', 'badge'];

  return actions.every((a) => {
    if (!a.action || !validActions.includes(a.action)) return false;

    if (a.action !== 'resizeArtboard') {
      if (!a.target || !validTargets.includes(a.target)) return false;
    }

    if (a.action === 'moveNode') {
      if (!a.position || (a.position.x === undefined && a.position.y === undefined)) {
        return false;
      }
    }

    if (a.action === 'scaleNode') {
      if (typeof a.factor !== 'number') return false;
    }

    if (a.action === 'resizeArtboard') {
      if (typeof a.ratio !== 'string') return false;
    }

    return true;
  });
}