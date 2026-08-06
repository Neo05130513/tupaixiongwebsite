import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_SESSION_SECONDS,
  createAdminSessionToken,
  getAdminConfig,
  isSameOrigin,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

export const runtime = "nodejs";

type LoginRateLimit = { count: number; resetAt: number };

const globalForLoginRateLimit = globalThis as typeof globalThis & {
  tupaixiongAdminLoginRateLimits?: Map<string, LoginRateLimit>;
};

const loginRateLimits =
  globalForLoginRateLimit.tupaixiongAdminLoginRateLimits ||
  new Map<string, LoginRateLimit>();
globalForLoginRateLimit.tupaixiongAdminLoginRateLimits = loginRateLimits;

function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function allowLoginAttempt(ip: string) {
  const now = Date.now();
  const current = loginRateLimits.get(ip);
  if (!current || current.resetAt < now) {
    loginRateLimits.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (current.count >= 10) return false;
  current.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "请求来源无效。" }, { status: 403 });
  }

  if (!getAdminConfig()) {
    return NextResponse.json(
      { message: "管理后台尚未配置登录凭据。" },
      { status: 503 },
    );
  }

  if (!allowLoginAttempt(getClientIp(request))) {
    return NextResponse.json(
      { message: "登录尝试过于频繁，请15分钟后再试。" },
      { status: 429 },
    );
  }

  let payload: { username?: unknown; password?: unknown };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "登录信息格式不正确。" },
      { status: 400 },
    );
  }

  const username = typeof payload.username === "string" ? payload.username : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (!verifyAdminCredentials(username, password)) {
    return NextResponse.json(
      { message: "账号或密码不正确。" },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ message: "登录成功。" });
  response.cookies.set(ADMIN_COOKIE_NAME, createAdminSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: ADMIN_SESSION_SECONDS,
  });
  return response;
}

export async function DELETE(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "请求来源无效。" }, { status: 403 });
  }

  const response = NextResponse.json({ message: "已退出登录。" });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
