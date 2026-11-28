module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { subject = 'Science', standard = 'Class 8', topic = 'Core Concepts', count = 20 } = req.body || {};
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return res.status(500).json({ success: false, error: 'OPENROUTER_API_KEY not set' });

  try {
    const prompt = `Generate ${count} distinct NCERT/CBSE ${standard} ${subject} multiple-choice questions on ${topic}. Return ONLY valid JSON with key "questions" containing an array of objects, each with: "question" (string), "options" (array of 4 strings), "correctAnswer" (integer 0-3), and "explanation" (short step-by-step explanation).`;

    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openrouter/free',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.5
      })
    });

    const data = await r.json();
    const rawText = (data?.choices?.[0]?.message?.content || '').replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(rawText);

    const questions = (parsed.questions || []).slice(0, count).map((q, i) => ({
      id: `ai_q_${i + 1}`,
      question: `Q${i + 1}. ${q.question}`,
      options: (q.options || []).slice(0, 4),
      correctAnswer: Number(q.correctAnswer || 0) % 4,
      explanation: String(q.explanation || '')
    }));

    return res.status(200).json({
      success: true,
      quiz: {
        id: `ai_quiz_${subject.toLowerCase().replace(/\s+/g, '_')}_${standard.toLowerCase().replace(/\s+/g, '_')}`,
        title: `AI ${subject} Mastery Quiz (${standard})`,
        subject,
        standard,
        durationSeconds: 1200,
        xpReward: 200,
        questions
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
};