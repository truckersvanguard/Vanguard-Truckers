// Shared form definitions + Netlify Forms submission.
// Netlify detects forms from the static file public/__forms.html at deploy time,
// then accepts urlencoded POSTs to that path with a matching `form-name`.

export async function submitNetlifyForm(formName: string, data: Record<string, string>) {
  const body = new URLSearchParams({ "form-name": formName, ...data }).toString();
  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!res.ok) throw new Error(`Form submit failed: ${res.status}`);
}
