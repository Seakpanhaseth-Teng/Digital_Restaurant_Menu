const ALLOWED_PROTOCOLS = ['https:'];

export function isValidImageUrl(url: string): boolean {
  if (!url || url.trim() === '') return true; // empty is allowed (placeholder)
  try {
    const parsed = new URL(url);
    return ALLOWED_PROTOCOLS.includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function sanitizeImageUrl(url: string): string {
  if (!url || url.trim() === '') return '';
  return isValidImageUrl(url) ? url : '';
}
