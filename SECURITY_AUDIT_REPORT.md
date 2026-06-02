# 🛡️ Security Audit Report — Personal Website

**Project**: Next.js 16 Static Personal Resume Site  
**Audit Date**: 2026-06-02  
**Auditor**: Automated Security Audit  
**Scope**: Full source code, dependencies, configuration, CSP, secrets, XSS, next/image  

---

## 📊 Summary

| Severity | Count | Description |
|----------|-------|-------------|
| 🔴 **CRITICAL** | 1 | PII exposed in public JSON |
| 🟠 **HIGH** | 3 | CSP missing, supply chain risk, email harvesting |
| 🟡 **MEDIUM** | 3 | PII leak via Google Fonts, no security headers, unsanitized data paths |
| 🟢 **LOW** | 4 | Minor dependency staleness, no robots.txt, font integrity, footer year |
| ✅ **PASS** | 4 | XSS clean, target=_blank safe, no API keys, input sources static |

---

## 🔴 CRITICAL FINDINGS

### C1: Personal Phone Number Exposed in Public JSON

**Severity**: CRITICAL  
**OWASP**: A01:2021 – Broken Access Control / Privacy Violation  
**File**: `src/data/profile.json:15`

```json
"phone": "17265652436",
```

This phone number is rendered publicly in `ContactSection.tsx` as:
```jsx
href: `tel:${profile.phone}`,
value: profile.phone,
```

**Risk**: Phone number harvestable by scrapers, spambots, and malicious actors. Also a personal privacy risk in China (个人信息保护法).

**Fix**: 
- Option A (recommended): Remove the phone number entirely from the public site, or use a contact form service.
- Option B: Encode it client-side with simple obfuscation (split rendering via JS).
- Option C: Replace with a WeChat QR code only (already partially done in SocialIcons).

---

## 🟠 HIGH FINDINGS

### H1: Content-Security-Policy Header Missing

**Severity**: HIGH  
**OWASP**: A05:2021 – Security Misconfiguration  
**File**: `next.config.ts`

There is **zero CSP configuration** in the Next.js config. This means:
- No XSS protection via script-src
- No restriction on where styles can load from
- No frame-ancestors (clickjacking protection)
- No report-uri for monitoring

**Fix**: Add CSP headers in `next.config.ts`:

```ts
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval'",  // framer-motion may need this
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob:",
              "connect-src 'self'",
              "frame-ancestors 'none'",           // clickjacking protection
              "base-uri 'self'",
              "form-action 'none'",                // no forms
              "upgrade-insecure-requests",
            ].join('; '),
          },
        ],
      },
    ];
  },
};
```

> Note: `'unsafe-inline'` for styles is needed due to framer-motion inline style injection. For a stricter policy, use nonces/hashes.

### H2: Dependency Version Pinning Risk (Supply Chain)

**Severity**: HIGH  
**OWASP**: A06:2021 – Vulnerable and Outdated Components  
**File**: `package.json`

```json
"clsx": "latest",
"framer-motion": "latest"
```

Using `"latest"` means every `npm install` could pull a different version — potentially one with a compromised release or breaking changes.

**Fix**: Pin to exact versions:
```json
"clsx": "^2.1.1",
"framer-motion": "^12.40.0"
```

### H3: Email Address Exposed for Harvesting

**Severity**: HIGH  
**OWASP**: A01:2021 – Broken Access Control  
**File**: `src/data/profile.json:16`

```json
"email": "bb2540739483@outlook.com",
```

Rendered in plain HTML as `mailto:` links in `ContactSection.tsx`. Email harvesters will scrape this.

**Fix**:
- Option A: Use a contact form with server-side email sending (requires backend)
- Option B: Obfuscate in the JSON and decode client-side
- Option C: Keep the mailto but accept the risk (common for personal sites)

---

## 🟡 MEDIUM FINDINGS

### M1: Google Fonts CDN Leaks User Data

**Severity**: MEDIUM  
**OWASP**: WSTG-CONF-05 – Enumerate Infrastructure  
**File**: `src/app/globals.css:1`

```css
@import url("https://fonts.googleapis.com/css2?...");
```

Every visitor makes a request to Google's servers, leaking:
- IP address
- User-Agent
- Referrer header (which page they're on)

This is a GDPR / privacy concern and a potential performance bottleneck.

**Fix**: Self-host fonts in `/public/fonts/` and use `@font-face` declarations. This also improves performance and removes a third-party dependency.

### M2: No Security-Related HTTP Headers

**Severity**: MEDIUM  
**OWASP**: A05:2021 – Security Misconfiguration

Missing headers beyond CSP:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`

**Fix**: Add all headers in `next.config.ts` (see full example below).

### M3: Unsanitized Data Rendering Paths

**Severity**: MEDIUM  
**OWASP**: A03:2021 – Injection  
**Files**: Most section components

All data from `profile.json`, `experience.json`, `projects.json`, `skills.json` is rendered directly into JSX without any sanitization layer. Currently safe because data is static, but:

- `profile.bio` contains free-text HTML content
- `intern.description`, `project.description` are free-text fields
- If any of these were ever to accept user input, XSS would be trivial

**Fix**: Add a `DOMPurify` wrapper for any free-text fields, even if static. This provides defense-in-depth.

```ts
// src/lib/sanitize.ts
import DOMPurify from 'dompurify';
export function sanitize(text: string): string {
  return DOMPurify.sanitize(text, { ALLOWED_TAGS: [] });
}
```

---

## 🟢 LOW FINDINGS

### L1: Slightly Outdated Dependencies

| Package | Current | Latest | Gap |
|---------|---------|--------|-----|
| next | 16.2.6 | 16.2.7 | 1 patch |
| react | 19.2.6 | 19.2.7 | 1 patch |
| react-dom | 19.2.6 | 19.2.7 | 1 patch |
| framer-motion | 12.38.0 | 12.40.0 | 2 patches |
| @types/react | 19.2.14 | 19.2.16 | 2 patches |
| tailwindcss | 3.4.19 | 4.3.0 | Major |

**Fix**: Run `npm update` to get patch fixes. Hold off on Tailwind 4.x migration until tested.

### L2: No robots.txt

No `robots.txt` in `/public/`. While personal sites typically want indexing, you may want to protect certain paths.

**Fix**: Add `public/robots.txt`:
```
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

### L3: Google Fonts No Integrity Check

The CSS `@import` from fonts.googleapis.com has no SRI (Subresource Integrity) hash. If Google's CDN is compromised, malicious CSS could be injected.

**Fix**: Self-hosting fonts (see M1) eliminates this risk entirely.

### L4: Dynamic Year in Footer

```tsx
{new Date().getFullYear()}
```

This is client-side rendered and thus the year will always be correct. Not a security issue per se, but worth noting that SSR/static generation won't render the year — it depends on hydration. For static export this is fine.

---

## ✅ PASSED CHECKS

### ✅ No XSS via dangerouslySetInnerHTML
Zero instances of `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, or `document.write()` found in any component.

### ✅ target="_blank" Correctly Secured
`SocialIcons.tsx:212-213` properly includes `rel="noopener noreferrer"` for all `_blank` links.

### ✅ No API Keys or Secrets Exposed
Zero API keys, tokens, passwords, or private keys found in source code.

### ✅ Static Data Sources
All content comes from local JSON files. No dynamic user input, no URL query parameters rendered, no `searchParams` usage.

---

## 🔧 RECOMMENDED FIXES — PRIORITIZED

### Immediate (CRITICAL/HIGH)

1. **Remove phone number** from `profile.json` or obfuscate it
2. **Pin dependency versions** in `package.json` (replace `"latest"`)
3. **Add CSP and security headers** in `next.config.ts`
4. **Consider email obfuscation** to reduce harvesting

### Short-term (MEDIUM)

5. **Self-host fonts** instead of Google Fonts CDN
6. **Add sanitization layer** for free-text content fields
7. **Add missing security headers**: nosniff, frame-ancestors, referrer-policy

### Nice-to-have (LOW)

8. Run `npm update` for patch versions
9. Add `robots.txt` and `sitemap.xml`
10. Add `security.txt` at `/.well-known/security.txt`

---

## 📋 Security Checklist for This Feature

- [ ] CSP header configured and tested  
- [ ] X-Content-Type-Options: nosniff set  
- [ ] X-Frame-Options: DENY or frame-ancestors 'none' set  
- [ ] Referrer-Policy set to strict-origin-when-cross-origin  
- [ ] Permissions-Policy restricts unnecessary APIs  
- [ ] All `target="_blank"` links have `rel="noopener noreferrer"`  
- [ ] No personal phone number in public-facing JSON  
- [ ] Email address obfuscated or form-based contact  
- [ ] All dependencies pinned to exact versions (no `"latest"`)  
- [ ] Fonts self-hosted or loaded with SRI integrity hash  
- [ ] No `dangerouslySetInnerHTML` or raw HTML rendering  
- [ ] No API keys, tokens, or secrets in source code  
- [ ] `robots.txt` present in `/public/`  
- [ ] `images.unoptimized` is intentional (required for static export)  
- [ ] All image `src` paths are validated (not user-controlled)  
- [ ] Canvas particles use `aria-hidden="true"` ✅  
- [ ] Performance context respects `prefers-reduced-motion` ✅  

---

## 📄 Recommended next.config.ts with Security Headers

```ts
import type { NextConfig } from "next";

const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "upgrade-insecure-requests",
].join('; ');

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: cspHeader },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
};

export default nextConfig;
```

> ⚠️ **Note**: Security headers in `next.config.ts` only apply when deployed via `next start`. For static export (HTML files), you must configure these at the web server or CDN level (nginx, Cloudflare, Vercel, etc.).

---

## 🎯 Static Export Special Considerations

Since this is a static export site, many server-side protections don't apply:

| Protection | Static Export | Mitigation |
|-----------|:---:|------------|
| CSP Headers | ❌ Not possible via Next.js | Configure at CDN/web server |
| HTTPS enforcement | ❌ Depends on host | Use Vercel/Cloudflare (auto HTTPS) |
| Server-side validation | ❌ No backend | All data is static (safe) |
| Rate limiting | ❌ No backend | CDN-level if needed |
| CORS headers | ❌ Not applicable | No cross-origin API calls |
| `.env` secrets | ✅ Safe | Not bundled in static output |

---

*Report generated by automated security audit — actionable findings only.*
