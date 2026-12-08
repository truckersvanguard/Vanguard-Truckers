// Sends a form to our own server route (app/api/submit), which forwards it to
// the company's Telegram group. The bot token never reaches the browser.

export async function submitForm(form: "driver-application" | "contact", data: Record<string, string>) {
  const res = await fetch("/api/submit/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ form, data }),
  });
  if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
}
