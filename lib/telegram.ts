// Server-only: formats form submissions and posts them to a Telegram group.
// Needs two Vercel environment variables:
//   TELEGRAM_BOT_TOKEN  from @BotFather
//   TELEGRAM_CHAT_ID    the group's id (a negative number, e.g. -1001234567890)

const LIMIT = 4000; // Telegram allows 4096 characters per message; keep a margin

export type FormName = "driver-application" | "contact";

// Only these fields are accepted from each form, in this order.
export const FIELDS: Record<FormName, [key: string, label: string][]> = {
  "driver-application": [
    ["name", "Name"],
    ["phone", "Phone"],
    ["email", "Email"],
    ["position", "Position"],
    ["location", "Location"],
    ["cdlClass", "CDL class"],
    ["personal", "Personal Information"],
    ["general", "General Information"],
    ["licenses", "Licenses"],
    ["history", "Employment History"],
    ["fmcsr", "FMCSR"],
    ["violations", "Violations"],
    ["accidents", "Accidents"],
    ["criminal", "Criminal Record"],
    ["signature", "Signature"],
  ],
  contact: [
    ["name", "Name"],
    ["email", "Email"],
    ["phone", "Phone"],
    ["message", "Message"],
  ],
};

// Short fields go together in the first message; long sections follow one by one.
const SUMMARY_KEYS = new Set(["name", "phone", "email", "position", "location", "cdlClass"]);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Split text into pieces no longer than `max`, preferring line breaks. */
function split(text: string, max: number): string[] {
  const out: string[] = [];
  let rest = text;
  while (rest.length > max) {
    let cut = rest.lastIndexOf("\n", max);
    if (cut < max / 2) cut = max;
    out.push(rest.slice(0, cut));
    rest = rest.slice(cut).replace(/^\n/, "");
  }
  if (rest) out.push(rest);
  return out;
}

/** Build the Telegram messages (HTML) for one submission. */
export function buildMessages(form: FormName, data: Record<string, string>): string[] {
  const fields = FIELDS[form];
  const get = (k: string) => (data[k] ?? "").trim();
  const title = form === "driver-application" ? "🚛 <b>New driver application</b>" : "✉️ <b>New contact message</b>";

  const summary = fields
    .filter(([k]) => form === "contact" || SUMMARY_KEYS.has(k))
    .filter(([k]) => get(k))
    .map(([k, label]) => (k === "message" ? `<b>${label}:</b>\n${esc(get(k))}` : `<b>${label}:</b> ${esc(get(k))}`))
    .join("\n");

  const first = `${title}\n\n${summary || "(no details)"}`;
  if (form === "contact") return split(first, LIMIT);

  // One block per section. A section too long for one message is cut into
  // pieces: split the plain text first (leaving room for &amp; etc.), then escape.
  const blocks: string[] = [];
  for (const [k, label] of fields) {
    if (SUMMARY_KEYS.has(k) || !get(k)) continue;
    // escaping can grow text up to 5x (& -> &amp;), so re-split any piece that grew too much
    const parts = split(get(k), 3000).flatMap((p) => (esc(p).length > 3800 ? split(p, 700) : [p]));
    parts.forEach((part, i) => {
      blocks.push(`<b>— ${label}${i ? " (cont.)" : ""} —</b>\n${esc(part)}`);
    });
  }

  // Pack blocks into as few messages as fit; usually the whole application is one.
  const name = esc(get("name") || "Applicant");
  const messages: string[] = [];
  let current = first;
  for (const block of blocks) {
    if (current.length + 2 + block.length > LIMIT) {
      messages.push(current);
      current = `🚛 <b>${name}</b> (continued)\n\n${block}`;
    } else {
      current += `\n\n${block}`;
    }
  }
  messages.push(current);
  return messages;
}

/** Send the messages in order. Throws if Telegram rejects any of them. */
export async function sendToTelegram(messages: string[]) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("Telegram is not configured");

  for (const text of messages) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Telegram error ${res.status}: ${body.slice(0, 200)}`);
    }
  }
}
