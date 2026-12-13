import { buildWhatsAppUrl } from '../config/siteConfig';

export function isValidIraqPhone(raw: string): boolean {
  const digits = raw.replace(/[^0-9]/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function triggerExternalLink(url: string): void {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function createWhatsAppLeadUrl(phoneDigits: string, lines: string[]): string {
  return buildWhatsAppUrl(phoneDigits, lines.filter(Boolean).join('\n'));
}
