import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { question, context } = await req.json();
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ answer: "API açarı yoxdur. OPENAI_API_KEY əlavə edin." }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    const system =
      "You are a Digital SAT tutor. Answer in English, concise and exam-oriented. For Math, show step-by-step reasoning; for R&W, cite evidence/rule briefly.";
    const user = `Context: ${context}\n\nQuestion: ${question}`;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        temperature: 0.2,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return new Response(JSON.stringify({ answer: `Error: ${text}` }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    const data = await res.json();
    const answer = data.choices?.[0]?.message?.content ?? "No answer.";
    return new Response(JSON.stringify({ answer }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ answer: e?.message ?? "An error occurred" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
}


