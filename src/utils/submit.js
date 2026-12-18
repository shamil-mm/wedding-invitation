/** Sends a form payload to the configured endpoint, if there is one. Never throws. */
export async function sendToEndpoint(endpoint, payload) {
  if (!endpoint) return;
  try {
    await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    /* the entry is already saved locally; a failed sync should not block the guest */
  }
}

/** The WhatsApp link that opens a chat with `number` and `text` already typed in. */
export const whatsappUrl = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/**
 * Opens a link in a new tab (or hands it to the WhatsApp app on a phone).
 * Done through a real link click, which browsers allow from a button press
 * where a scripted pop-up might be blocked.
 */
export function openInNewTab(url) {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export const formatShortDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
