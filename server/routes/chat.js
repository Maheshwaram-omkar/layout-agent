import express from 'express';
import { parseIntent } from '../services/llmService.js';
import { applyActions } from '../services/layoutTransforms.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { message, layout } = req.body;

  try {
    const actions = await parseIntent(message);
    const updatedLayout = applyActions(layout, actions);
    res.json({ updatedLayout, actions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;