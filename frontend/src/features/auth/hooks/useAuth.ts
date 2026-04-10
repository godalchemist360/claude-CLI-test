"use client";

import { useEffect, useState } from "react";
import { getMe } from "../api/authApi";
import type { UserProfile } from "../types/auth";

/** useAuth hook 的回傳型別 */
interface UseAuthReturn {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * 檢查當前登入狀態的 hook。
 * 呼叫 /api/auth/me 取得使用者資料。
 */
export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const checkAuth = async () => {
      try {
        const profile = await getMe();
        if (!cancelled) {
          setUser(profile);
        }
      } catch {
        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    checkAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  return { user, isLoading, error };
}
