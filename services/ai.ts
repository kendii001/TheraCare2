const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions';

const API_KEY = process.env.GROQ_API_KEY;

interface Message {
  role: 'user' | 'ai';
  text: string;
}

export async function askThera(
  userMsg: string,
  mood: string | null,
  history: Message[]
): Promise<string> {
  const response = await fetch(GROQ_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 1000,
      messages: [
        {
          role: 'system',
          content: `You are Thera, a compassionate AI mental health companion in the TheraCare app.
User mood: ${mood || 'unknown'}.
Be warm, brief (2-3 sentences), empathetic. Never diagnose.
Suggest breathing, journaling, or a therapist when helpful. Add a gentle emoji.`,
        },
        ...history
          .slice(-8)
          .map(m => ({
            role: m.role === 'ai' ? 'assistant' : 'user',
            content: m.text,
          })),
        { role: 'user', content: userMsg },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    console.error('Groq error:', response.status, err);
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? "I'm here with you. You are not alone. 💜";
}