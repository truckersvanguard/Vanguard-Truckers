import { FIELDS, buildMessages, sendToTelegram, type FormName } from "@/lib/telegram";

const MAX_BYTES = 200_000; // a full application is well under this

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return Response.json({ ok: false, error: "Too large" }, { status: 413 });

  let body: { form?: string; data?: Record<string, unknown> };
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  const form = body.form as FormName;
  if (!(form in FIELDS) || typeof body.data !== "object" || body.data === null) {
    return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (String(body.data["bot-field"] ?? "").trim()) return Response.json({ ok: true });

  // Keep only the known fields, as strings.
  const data: Record<string, string> = {};
  for (const [k] of FIELDS[form]) {
    const v = body.data[k];
    if (typeof v === "string") data[k] = v;
  }
  if (!data.name?.trim() || (!data.email?.trim() && !data.phone?.trim())) {
    return Response.json({ ok: false, error: "Missing name or contact details" }, { status: 400 });
  }

  try {
    await sendToTelegram(buildMessages(form, data));
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Form delivery failed:", err);
    return Response.json({ ok: false, error: "Could not deliver" }, { status: 502 });
  }
}
