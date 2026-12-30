/** Sends a form to public/send.php on our own hosting, which emails it to the office. */
export async function sendForm(form: HTMLFormElement) {
  const payload: Record<string, string> = {};
  for (const [k, v] of new FormData(form).entries()) payload[k] = payload[k] ? `${payload[k]}, ${v}` : String(v);
  const res = await fetch('/send.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
}
