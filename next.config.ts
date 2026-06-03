import type { NextConfig } from "next";

// 鈹€鈹€ Security: Content-Security-Policy 鈹€鈹€
// NOTE: CSP headers via next.config only work with `next start` (server mode).
// For static export, configure these at CDN/web server level (Vercel, Cloudflare, Nginx).
const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline'",     // Next.js requires unsafe-inline for runtime scripts
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // inline styles from framer-motion
  "font-src 'self' https://fonts.gstatic.com",        // Google Fonts (until self-hosted)
  "img-src 'self' data: blob:",                       // images + canvas blobs
  "connect-src 'self'",
  "frame-ancestors 'none'",                           // clickjacking protection
  "base-uri 'self'",
  "form-action 'none'",                               // no forms on this static site
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  // 鈹€鈹€ Static export: images must be unoptimized 鈹€鈹€
  images: {
    unoptimized: true,
  },
  
  // 鈹€鈹€ Static export output 鈹€鈹€
  output: "export",
  
  // 鈹€鈹€ Security headers (effective with `next start`; for static export use CDN) 鈹€鈹€
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // --- Content Security Policy ---
          { key: "Content-Security-Policy", value: cspHeader },

          // --- Prevent MIME type sniffing ---
          { key: "X-Content-Type-Options", value: "nosniff" },

          // --- Clickjacking protection ---
          { key: "X-Frame-Options", value: "DENY" },

          // --- Referrer policy: strip path from cross-origin requests ---
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },

          // --- Restrict browser features ---
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },

          // --- HSTS (only over HTTPS; set max-age to 2 years) ---
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
