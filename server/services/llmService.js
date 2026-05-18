import OpenAI from 'openai';
import { systemPrompt } from '../prompts/systemPrompt.js';

function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  if (
    !apiKey ||
    apiKey === 'sk-...' ||
    apiKey === 'your_openai_api_key_here' ||
    apiKey.startsWith('your_') ||
    apiKey.toLowerCase().startsWith('youropen')
  ) {
    throw new Error('Set a real OPENAI_API_KEY in server/.env, then restart the server.');
  }

  return new OpenAI({ apiKey });
}

export async function parseIntent(message) {
  const client = getOpenAIClient();

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: message }
    ],
    temperature: 0
  });

  try {
    const text = response.choices[0].message.content;
    return JSON.parse(text);
  } catch {
    return [];
  }
}
