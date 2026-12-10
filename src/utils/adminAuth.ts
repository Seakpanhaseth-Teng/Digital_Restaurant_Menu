const PIN_STORAGE_KEY = 'adminPinHash';
const SESSION_STORAGE_KEY = 'adminSession';
const SESSION_TTL_MS = 30 * 60 * 1000; // 30 minutes

async function sha256(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  const hashArray = Array.from(new Uint8Array(buf));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function isPinSet(): boolean {
  try {
    return !!localStorage.getItem(PIN_STORAGE_KEY);
  } catch {
    return false;
  }
}

export async function setPin(pin: string): Promise<void> {
  try {
    const hash = await sha256(pin);
    localStorage.setItem(PIN_STORAGE_KEY, hash);
  } catch {
    /* localStorage full — silently ignore */
  }
}

export async function verifyPin(pin: string): Promise<boolean> {
  try {
    const stored = localStorage.getItem(PIN_STORAGE_KEY);
    if (!stored) return false;
    const hash = await sha256(pin);
    return stored === hash;
  } catch {
    return false;
  }
}

export async function enterPin(pin: string): Promise<boolean> {
  if (!(await verifyPin(pin))) return false;
  startAdminSession();
  return true;
}

export function isAdminSessionActive(): boolean {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return false;
    const { expiresAt } = JSON.parse(raw);
    return Date.now() < expiresAt;
  } catch {
    return false;
  }
}

export function startAdminSession(): void {
  try {
    const expiresAt = Date.now() + SESSION_TTL_MS;
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ expiresAt }));
  } catch {
    /* localStorage full — silently ignore */
  }
}

export function endAdminSession(): void {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    /* silently ignore */
  }
}
