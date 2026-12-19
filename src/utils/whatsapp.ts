import { buildWhatsAppUrl } from '../config/siteConfig';

export function isValidIraqPhone(value: string): boolean {
  const digits = value.replace(/[^0-9]/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export function createWhatsAppLeadUrl(phoneDigits: string, lines: string[]): string {
  const body = lines.filter(Boolean).join('\n');
  return buildWhatsAppUrl(phoneDigits, body);
}

/**
 * Triggers an external link safely inside sandboxed iframes without window.open/window.alert.
 */
export function triggerExternalLink(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
