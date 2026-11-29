import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/** HMAC-SHA256 hex digest, matching PHP's hash_hmac('sha256', …) in daydream-core. */
export function hmac(secret: string, message: string): string {
  return createHmac("sha256", secret).update(message).digest("hex");
}

/** Constant-time comparison of two hex digests. */
export function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function requireSecret(name: "DAYDREAM_REVALIDATE_SECRET" | "DAYDREAM_PREVIEW_SECRET"): string | null {
  const value = process.env[name]?.trim();
  return value && value.length >= 16 ? value : null;
}
