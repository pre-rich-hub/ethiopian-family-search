/** Sends a form to Web3Forms (free, no backend), which emails the client. Key: NEXT_PUBLIC_WEB3FORMS_KEY in .env. */
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

export async function sendForm(form: HTMLFormElement) {
  const payload: Record<string, string> = { access_key: WEB3FORMS_KEY };
  for (const [k, v] of new FormData(form).entries()) payload[k] = payload[k] ? `${payload[k]}, ${v}` : String(v);
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message);
}
