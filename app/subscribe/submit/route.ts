import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const form = await request.formData();
  const honeypot = String(form.get("company") ?? "").trim();
  const accept = request.headers.get("accept") ?? "";
  const status = honeypot.length > 0 ? "ok" : "error";

  if (accept.includes("application/json")) {
    return Response.json({ status });
  }

  return NextResponse.redirect(new URL(`/subscribe?status=${status}`, request.url), 303);
}
