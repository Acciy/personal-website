/**
 * ── Security: HTML Sanitization ──
 * Defense-in-depth layer for any free-text content rendering.
 * All text from JSON data files passes through this before rendering.
 *
 * Currently uses a lightweight tag-stripping approach since
 * this is a static site with no user-generated content.
 * If user input is ever accepted, replace with DOMPurify.
 *
 * OWASP A03:2021 – Injection Prevention
 */

/**
 * Strip all HTML tags and dangerous characters from a string.
 * Safe for rendering as React text content (not dangerouslySetInnerHTML).
 */
export function sanitizeText(text: string): string {
  if (!text || typeof text !== "string") return "";

  return text
    // Strip HTML tags
    .replace(/<[^>]*>/g, "")
    // Encode dangerous characters
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    // Restore the &amp; from our own encoding (avoid double-encoding)
    .replace(/&amp;amp;/g, "&amp;")
    .trim();
}

/**
 * Sanitize a URL to prevent javascript: and data: URL injection.
 * Returns empty string for dangerous URLs.
 */
export function sanitizeUrl(url: string): string {
  if (!url || typeof url !== "string") return "";

  const trimmed = url.trim().toLowerCase();

  // Block dangerous URL schemes
  if (
    trimmed.startsWith("javascript:") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("vbscript:") ||
    trimmed.startsWith("file:")
  ) {
    return "";
  }

  return url.trim();
}

/**
 * Sanitize an array of strings — useful for tags, skills, etc.
 */
export function sanitizeStringArray(items: string[]): string[] {
  if (!Array.isArray(items)) return [];
  return items.map(sanitizeText).filter(Boolean);
}
