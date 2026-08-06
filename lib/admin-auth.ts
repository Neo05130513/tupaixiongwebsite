import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "tupaixiong_admin_session";
export const ADMIN_SESSION_SECONDS = 8 * 60 * 60;

type AdminConfig = {
  username: string;
  password: string;
  secret: string;
};

export function getAdminConfig(): AdminConfig | null {
  const username = process.env.ADMIN_USERNAME?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!username || !password || !secret || secret.length < 32) {
    return null;
  }

  return { username, password, secret };
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

function signSession(expiresAt: number, config: AdminConfig) {
  return createHmac("sha256", config.secret)
    .update(config.username + ":" + expiresAt)
    .digest("base64url");
}

export function verifyAdminCredentials(username: string, password: string) {
  const config = getAdminConfig();
  if (!config) return false;
  return (
    safeEqual(username, config.username) && safeEqual(password, config.password)
  );
}

export function createAdminSessionToken() {
  const config = getAdminConfig();
  if (!config) throw new Error("ADMIN_AUTH_NOT_CONFIGURED");

  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS;
  return expiresAt + "." + signSession(expiresAt, config);
}

export function verifyAdminSessionToken(token?: string) {
  const config = getAdminConfig();
  if (!config || !token) return false;

  const [expiresText, signature, extra] = token.split(".");
  const expiresAt = Number(expiresText);
  if (extra || !signature || !Number.isSafeInteger(expiresAt)) return false;
  if (expiresAt <= Math.floor(Date.now() / 1000)) return false;

  return safeEqual(signature, signSession(expiresAt, config));
}

export async function isAdminSessionAuthenticated() {
  const cookieStore = await cookies();
  return verifyAdminSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  return origin === new URL(request.url).origin;
}
