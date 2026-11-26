// Writes site/_headers. Run `node make-headers.js` after EVERY edit to site/index.html:
// the CSP pins the inline script by its SHA-256, so a stale hash blanks the site.
const fs = require("fs"), crypto = require("crypto"), path = require("path");
const html = fs.readFileSync(path.join(__dirname, "site", "index.html"));
const text = html.toString("utf8");
const scripts = [...text.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (scripts.length !== 1) throw new Error("expected exactly 1 inline script, found " + scripts.length);
const hash = crypto.createHash("sha256").update(Buffer.from(scripts[0], "utf8")).digest("base64");

const csp = [
  "default-src 'none'",
  `script-src 'sha256-${hash}' https://www.gstatic.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // 8 style="" attributes need it; CSS cannot run code
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src https://firestore.googleapis.com",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const permissions = ["camera", "microphone", "geolocation", "display-capture", "usb", "serial", "hid",
  "bluetooth", "midi", "payment", "clipboard-read", "accelerometer", "gyroscope", "magnetometer"]
  .map(f => f + "=()").join(", ");

const out = `/*
  Content-Security-Policy: ${csp}
  Permissions-Policy: ${permissions}
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Permitted-Cross-Domain-Policies: none
  X-Robots-Tag: noindex, nofollow, noarchive
`;
fs.writeFileSync(path.join(__dirname, "site", "_headers"), out);
console.log("site/_headers written, script hash sha256-" + hash);
