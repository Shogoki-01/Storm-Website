/**
 * Small content/config helpers shared across pages and components.
 */
import { site } from './site';

/**
 * Returns true if a config value is still an unresolved placeholder.
 * Placeholder values follow the `PLACEHOLDER` / `PLACEHOLDER_*` convention.
 */
export function isPlaceholder(value: string | undefined | null): boolean {
  if (!value) return true;
  return value.startsWith('PLACEHOLDER');
}

/**
 * Build a mailto: link that pre-fills subject and (optionally) a body.
 * Used as the v1 contact baseline — every inquiry routes to site.contactEmail.
 */
export function mailto(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) params.set('body', body);
  return `mailto:${site.contactEmail}?${params.toString()}`;
}

/** Convenience: a formatted phone link, or null when still a placeholder. */
export function telLink(): string | null {
  if (isPlaceholder(site.phone)) return null;
  return `tel:${site.phone.replace(/[^0-9+]/g, '')}`;
}

/** Whether a portal/maintenance external link is ready, or should fall back to contact. */
export function externalReady(url: string): boolean {
  return !isPlaceholder(url) && /^https?:\/\//.test(url);
}
