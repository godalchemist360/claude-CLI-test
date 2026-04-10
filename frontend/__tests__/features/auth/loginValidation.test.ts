import {
  validateEmail,
  validatePassword,
  validateLoginForm,
} from "@/src/features/auth/validation/loginValidation";

/**
 * 登入表單驗證規則單元測試。
 * 測試情境：空白 email/password、格式錯誤 email、正確輸入。
 */
describe("loginValidation", () => {
  describe("validateEmail", () => {
    it("空白 email 應回傳錯誤訊息", () => {
      const result = validateEmail("");
      expect(result).toBe("請輸入您的電子郵件地址");
    });

    it("格式錯誤的 email 應回傳錯誤訊息", () => {
      const result = validateEmail("not-an-email");
      expect(result).toBe("請輸入有效的電子郵件地址");
    });

    it("正確 email 應回傳 undefined", () => {
      const result = validateEmail("user@example.com");
      expect(result).toBeUndefined();
    });
  });

  describe("validatePassword", () => {
    it("空白密碼應回傳錯誤訊息", () => {
      const result = validatePassword("");
      expect(result).toBe("請輸入您的帳戶密碼");
    });

    it("有值的密碼應回傳 undefined", () => {
      const result = validatePassword("anypassword");
      expect(result).toBeUndefined();
    });
  });

  describe("validateLoginForm", () => {
    it("空白表單應回傳兩個錯誤且 isValid 為 false", () => {
      const result = validateLoginForm({ email: "", password: "" });
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeDefined();
      expect(result.errors.password).toBeDefined();
    });

    it("正確表單應回傳 isValid 為 true 且無錯誤", () => {
      const result = validateLoginForm({
        email: "user@example.com",
        password: "P@ssw0rd123",
      });
      expect(result.isValid).toBe(true);
      expect(result.errors.email).toBeUndefined();
      expect(result.errors.password).toBeUndefined();
    });
  });
});
