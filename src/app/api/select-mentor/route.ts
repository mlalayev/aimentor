import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { mentorId } = await req.json();
  if (!mentorId) {
    return new Response(JSON.stringify({ ok: false, error: "mentorId required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
  const headers = new Headers({ "Content-Type": "application/json" });
  const maxAge = 60 * 60 * 24 * 30; // 30 days
  headers.append("Set-Cookie", `mentorId=${encodeURIComponent(mentorId)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`);
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
}




