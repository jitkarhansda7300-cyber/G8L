exports.handler = async (event) => {
  if (event.httpMethod !== "POST")
    return { statusCode: 405, body: "Method not allowed" };
  const { messages } = JSON.parse(event.body);
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are g8L, a helpful AI assistant." },
        ...messages.slice(-20),
      ],
    }),
  });
  const d = await r.json();
  const reply = d.choices?.[0]?.message?.content || "Error: " + JSON.stringify(d);
  return { statusCode: 200, body: JSON.stringify({ reply }) };
};
