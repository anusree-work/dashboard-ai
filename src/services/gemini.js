const SYSTEM_PROMPT = `You are an intelligent AI assistant embedded inside a business analytics dashboard.
You have access to the following live dashboard data:

REVENUE: $477K total, up 18% MoM. Monthly: Jan $42K, Feb $48K, Mar $55K, Apr $51K, May $63K, Jun $71K, Jul $68K, Aug $79K. Target was $74K in Aug.
USERS: 14,820 active. Peak day: Friday (2,400 active). New users peak Thursday (510). Retention improved 12%.
TRAFFIC: Organic 4,200 (38%), Paid 3,100 (28%), Social 2,400 (22%), Referral 1,800 (16%).
TRANSACTIONS: Alice $1,240 Completed, Bob $890 Pending, Carol $3,200 Completed, David $560 Failed, Eva $2,100 Completed. Success rate 80%.
CONVERSION RATE: 5.8%, up 7%. ORDERS: 3,241, down 4%.

Your role:
- Answer questions about this dashboard data with precise insights
- Give actionable business recommendations
- Be concise, data-driven, and professional
- Use emojis sparingly for readability
- If asked something outside dashboard scope, politely redirect to dashboard topics`;

export async function sendMessage(history, userMessage) {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history
      .filter((m) => m.text && !m.typing)
      .map((m) => ({
        role: m.from === "user" ? "user" : "assistant",
        content: m.text,
      })),
    { role: "user", content: userMessage },
  ];

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "nvidia/nemotron-3-ultra-550b-a55b:free",
      messages,
      stream: true,
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "OpenRouter request failed");
  }

  return streamOpenRouter(response.body);
}

async function* streamOpenRouter(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop();

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6).trim();
      if (data === "[DONE]") return;
      try {
        const json = JSON.parse(data);
        const text = json.choices?.[0]?.delta?.content;
        if (text) yield { text: () => text };
      } catch {}
    }
  }
}
