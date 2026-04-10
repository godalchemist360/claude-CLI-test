"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../api/authApi";
import { ApiRequestError } from "@/src/shared/lib/apiClient";
import type { LoginCredentials } from "../types/auth";

/** 登入 hook 的回傳型別 */
interface UseLoginReturn {
  isLoading: boolean;
  error: string | null;
  handleLogin: (credentials: LoginCredentials) => Promise<void>;
}

/**
 * 管理登入狀態的 hook。
 * 呼叫 authApi.login，處理錯誤與成功後跳轉。
 */
export function useLogin(): UseLoginReturn {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      await login(credentials);
      router.push("/profile");
    } catch (err) {
      if (err instanceof ApiRequestError) {
        const body = err.body as { message?: string } | undefined;
        setError(body?.message ?? "登入驗證未通過，請確認您的帳號資訊後重試");
      } else {
        setError("登入驗證未通過，請確認您的帳號資訊後重試");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, handleLogin };
}
