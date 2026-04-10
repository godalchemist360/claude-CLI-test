/** 登入請求的憑證資料 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/** 使用者個人資料（來自 API 回應） */
export interface UserProfile {
  email: string;
  createdAt: string; // ISO 8601 UTC 格式
}

/** API 錯誤回應（業務錯誤 / 認證錯誤） */
export interface ApiError {
  message: string;
}

/** API 欄位驗證錯誤回應 */
export interface ApiValidationError {
  errors: Record<string, string[]>;
}

/** 表單欄位驗證結果 */
export interface ValidationResult {
  isValid: boolean;
  errors: {
    email?: string;
    password?: string;
  };
}
