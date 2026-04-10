import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** 受保護的路徑（需登入） */
const PROTECTED_PATHS = ["/profile"];

/** 登入頁面路徑（已登入時跳轉） */
const AUTH_PATH = "/login";

/**
 * Next.js Proxy（原 middleware）。
 * 檢查 auth_token cookie 決定存取權限：
 * - 未登入訪問 /profile → 跳轉 /login
 * - 已登入訪問 /login → 跳轉 /profile
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = request.cookies.has("auth_token");

  // 未登入嘗試訪問受保護頁面 → 跳轉登入頁
  if (PROTECTED_PATHS.some((p) => pathname.startsWith(p)) && !hasToken) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 已登入訪問登入頁 → 跳轉個人資料頁
  if (pathname === AUTH_PATH && hasToken) {
    return NextResponse.redirect(new URL("/profile", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*", "/login"],
};
