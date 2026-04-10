import type { LoginCredentials, ValidationResult } from "../types/auth";

/** Email 格式正則表達式 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 驗證 email 欄位，回傳錯誤訊息或 undefined */
export function validateEmail(email: string): string | undefined {
  if (!email.trim()) {
    return "請輸入您的電子郵件地址";
  }
  if (!EMAIL_REGEX.test(email)) {
    return "請輸入有效的電子郵件地址";
  }
  return undefined;
}

/** 驗證密碼欄位，回傳錯誤訊息或 undefined */
export function validatePassword(password: string): string | undefined {
  if (!password) {
    return "請輸入您的帳戶密碼";
  }
  return undefined;
}

/** 驗證整份登入表單 */
export function validateLoginForm(
  credentials: LoginCredentials
): ValidationResult {
  const emailError = validateEmail(credentials.email);
  const passwordError = validatePassword(credentials.password);

  return {
    isValid: !emailError && !passwordError,
    errors: {
      email: emailError,
      password: passwordError,
    },
  };
}
