import type { ContactPayload, ContactResponse } from '@/lib/types';

const USE_MOCK = import.meta.env.VITE_CONTACT_MOCK === 'true';

export async function submitContactForm(payload: ContactPayload): Promise<ContactResponse> {
  if (USE_MOCK) {
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    return {
      ok: true,
      message: 'Mock submission succeeded (VITE_CONTACT_MOCK=true).',
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as ContactResponse | null;

    if (!response.ok) {
      return {
        ok: false,
        code: data?.code ?? (response.status === 429 ? 'RATE_LIMITED' : 'PROVIDER_ERROR'),
        message: data?.message ?? `Request failed (${response.status}).`,
      };
    }

    return data ?? { ok: true, message: 'Message sent.' };
  } catch (error) {
    const isAbort = error instanceof DOMException && error.name === 'AbortError';
    return {
      ok: false,
      code: 'PROVIDER_ERROR',
      message: isAbort ? 'Request timed out.' : 'Network error while sending message.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
