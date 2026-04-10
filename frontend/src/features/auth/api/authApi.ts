import { apiRequest } from "@/src/shared/lib/apiClient";
import type { LoginCredentials, UserProfile } from "../types/auth";

/** 呼叫登入 API */
export async function login(credentials: LoginCredentials): Promise<UserProfile> {
  return apiRequest<UserProfile>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

/** 呼叫取得當前使用者 API */
export async function getMe(): Promise<UserProfile> {
  return apiRequest<UserProfile>("/api/auth/me");
}
