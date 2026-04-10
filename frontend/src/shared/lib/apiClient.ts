/** API 基礎網址 */
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

/** 統一的 API 請求錯誤 */
export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

/**
 * 封裝的 HTTP 客戶端，自動攜帶 credentials（cookie）
 * 並提供統一的錯誤處理。
 */
export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;

  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  // 204 No Content（如登出成功）
  if (response.status === 204) {
    return undefined as T;
  }

  const body = await response.json();

  if (!response.ok) {
    throw new ApiRequestError(
      body.message ?? "請求失敗",
      response.status,
      body
    );
  }

  return body as T;
}
