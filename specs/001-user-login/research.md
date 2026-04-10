# 研究報告：使用者登入系統

**日期**: 2026-04-09
**分支**: `001-user-login`

## 1. 認證機制選擇

**決策**: 使用 JWT（JSON Web Token）透過 HttpOnly cookie 傳遞。

**理由**:
- 前後端分離架構下，JWT 為無狀態認證的標準做法。
- HttpOnly cookie 防止 JavaScript 存取 token，抵禦 XSS 攻擊。
- Secure 旗標確保僅透過 HTTPS 傳送。
- SameSite=Lax 防止基本的 CSRF 攻擊，同時允許導覽連結運作。

**替代方案**:
- Session-based 認證：需要 server-side store（Redis 或資料庫），
  增加基礎設施複雜度，對簡單登入系統而言過度設計。
- JWT 存於 localStorage：易受 XSS 攻擊，不符安全需求。
- OAuth2：本系統無第三方登入需求，引入不必要的協定複雜度。

## 2. 密碼雜湊演算法

**決策**: 使用 BCrypt（透過 BCrypt.Net-Next NuGet 套件）。

**理由**:
- BCrypt 為業界標準密碼雜湊演算法，內建 salt 與可調整的
  work factor。
- 預設 work factor 11（2^11 = 2048 次迭代）提供足夠的
  暴力破解防護。
- ASP.NET Core 內建的 `PasswordHasher<T>` 使用 PBKDF2，
  亦為合理選擇，但 BCrypt 在社群中更廣泛使用且 API 更直觀。

**替代方案**:
- Argon2：更新的演算法，記憶體硬化特性更佳，但 .NET 生態系
  支援較 BCrypt 少，對本系統的安全等級需求已足夠。
- SHA-256 + salt：不適合密碼雜湊，缺乏 work factor 機制。

## 3. JWT 套件選擇

**決策**: 使用 ASP.NET Core 內建的
`Microsoft.AspNetCore.Authentication.JwtBearer`。

**理由**:
- .NET 10 內建完整的 JWT 支援，無需額外第三方套件。
- 與 ASP.NET Core middleware pipeline 完美整合。
- 支援 HMAC-SHA256 簽署，對單一服務架構足夠安全。

## 4. 前端 HTTP 客戶端

**決策**: 使用原生 `fetch` API 封裝為 `apiClient.ts`。

**理由**:
- Next.js App Router 完整支援原生 fetch，包含快取與重新驗證。
- 避免引入 axios 等額外依賴，減少 bundle 大小。
- 封裝層處理統一的錯誤格式與認證狀態檢查。

**替代方案**:
- Axios：功能豐富但對本系統僅有 3 個 API 呼叫而言過重。
- SWR / React Query：適合複雜資料取得場景，本系統資料需求
  簡單，暫不引入。

## 5. 前端表單驗證

**決策**: 手動驗證（自定義 validation 函式）。

**理由**:
- 僅有 email 與 password 兩個欄位，驗證邏輯極其簡單。
- 引入 Zod 或 Yup 等驗證庫會增加不必要的依賴。
- 驗證規則抽出為獨立檔案 `loginValidation.ts`，符合憲法
  原則五的關注點分離。

## 6. CORS 設定

**決策**: 後端設定允許前端 origin 的 CORS 政策，允許
credentials（cookie）。

**理由**:
- 前後端分離部署，前端與後端位於不同 origin。
- 必須設定 `AllowCredentials()` 才能在跨域請求中攜帶 cookie。
- 開發環境允許 `http://localhost:3000`，生產環境依實際
  部署網域設定。

## 7. 資料庫 Migration 策略

**決策**: 使用 EF Core Code First Migration，應用程式啟動時
自動執行 `Database.Migrate()` 並 seed data。

**理由**:
- 開發階段自動 migrate 簡化流程。
- Seed data 在 `OnModelCreating` 或啟動邏輯中執行，
  確保測試帳號始終存在。
- 生產環境應改為 CI/CD pipeline 中執行 migration，
  但本系統為練習專案，自動 migrate 已足夠。
