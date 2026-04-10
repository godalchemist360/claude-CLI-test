# 任務清單：使用者登入系統（User Login System）

**輸入**: 設計文件 `/specs/001-user-login/`
**前置條件**: plan.md（必要）、spec.md（必要）、research.md、
data-model.md、contracts/auth-api.md

**測試**: 憲法原則 II「測試完整性（不可妥協）」要求所有程式碼
必須有對應測試，因此每個使用者故事皆包含測試任務。

**組織方式**: 任務按使用者故事分組，每個故事可獨立實作與測試。

## 格式: `[ID] [P?] [Story] 描述`

- **[P]**: 可平行執行（不同檔案、無依賴）
- **[Story]**: 所屬使用者故事（US1、US2、US3 等）
- 包含確切的檔案路徑

## 路徑慣例

- **後端**: `backend/LoginSystem.Api/`、`backend/LoginSystem.Api.Tests/`
- **前端**: `frontend/src/`、`frontend/__tests__/`

---

## Phase 1: 初始設定（共用基礎建設）

**目的**: 專案初始化與基本結構建立

- [x] T001 建立後端專案結構，執行 `dotnet new web -n LoginSystem.Api` 於 `backend/LoginSystem.Api/`
- [x] T002 建立後端測試專案，執行 `dotnet new xunit -n LoginSystem.Api.Tests` 於 `backend/LoginSystem.Api.Tests/`，加入對 `LoginSystem.Api` 的專案參考
- [x] T003 [P] 建立前端專案，執行 `npx create-next-app@latest` 於 `frontend/`，啟用 TypeScript 與 App Router
- [x] T004 [P] 安裝後端 NuGet 套件：`Npgsql.EntityFrameworkCore.PostgreSQL`、`BCrypt.Net-Next`、`Microsoft.AspNetCore.Authentication.JwtBearer` 於 `backend/LoginSystem.Api/`
- [x] T005 建立後端目錄結構：`backend/LoginSystem.Api/Features/Auth/`、`backend/LoginSystem.Api/Data/`、`backend/LoginSystem.Api/Models/`
- [x] T006 [P] 建立前端目錄結構：`frontend/src/features/auth/components/`、`frontend/src/features/auth/hooks/`、`frontend/src/features/auth/api/`、`frontend/src/features/auth/validation/`、`frontend/src/features/auth/types/`、`frontend/src/shared/components/`、`frontend/src/shared/lib/`

---

## Phase 2: 基礎建設（阻斷性前置條件）

**目的**: 所有使用者故事共用的核心基礎設施

**⚠️ 重要**: 在本階段完成前，不得開始任何使用者故事的實作

- [x] T007 建立 User 實體模型於 `backend/LoginSystem.Api/Models/User.cs`（Id: Guid PK、Email: string unique、PasswordHash: string、CreatedAt: DateTime UTC）
- [x] T008 建立 AppDbContext 於 `backend/LoginSystem.Api/Data/AppDbContext.cs`（Users DbSet、Email 唯一索引設定）
- [x] T009 建立 SeedData 於 `backend/LoginSystem.Api/Data/SeedData.cs`（alice@example.com 與 bob@example.com 兩個測試帳號，密碼以 BCrypt 雜湊）
- [x] T010 設定 `backend/LoginSystem.Api/appsettings.Development.json`（PostgreSQL 連線字串、JWT SecretKey/Issuer/ExpirationDays）
- [x] T011 建立 AuthConstants 於 `backend/LoginSystem.Api/Features/Auth/AuthConstants.cs`（Cookie 名稱 `auth_token`、JWT 過期天數 7、Cookie 路徑等常數）
- [x] T012 [P] 建立 AuthDtos 於 `backend/LoginSystem.Api/Features/Auth/AuthDtos.cs`（LoginRequest、LoginResponse、UserResponse、ErrorResponse record）
- [x] T013 建立 JwtTokenService 於 `backend/LoginSystem.Api/Features/Auth/JwtTokenService.cs`（GenerateToken 方法，接受 User 回傳 JWT 字串）
- [x] T014 建立 AuthService 於 `backend/LoginSystem.Api/Features/Auth/AuthService.cs`（ValidateCredentials 方法，接受 email/password 回傳 User 或 null）
- [x] T015 設定 Program.cs 於 `backend/LoginSystem.Api/Program.cs`（EF Core + PostgreSQL、JWT Authentication、CORS 允許 localhost:3000 含 credentials、自動 Database.Migrate + Seed）
- [x] T016 [P] 建立前端型別定義於 `frontend/src/features/auth/types/auth.ts`（LoginCredentials、UserProfile、ApiError interface）
- [x] T017 [P] 建立前端 API 客戶端於 `frontend/src/shared/lib/apiClient.ts`（封裝 fetch，自動帶 credentials: 'include'，統一錯誤處理）
- [x] T018 建立後端測試基礎設施 ApiTestFixture 於 `backend/LoginSystem.Api.Tests/TestFixtures/ApiTestFixture.cs`（WebApplicationFactory 設定，使用 in-memory 或 test PostgreSQL）

**檢查點**: 基礎設施就緒，使用者故事實作可以開始

---

## Phase 3: 使用者故事 1 + 5 — 登入與存取保護（優先級：P1）🎯 MVP

**目標**: 使用者能以 email 與密碼登入，未登入者被導向登入頁

**獨立測試**: 啟動後端與前端，訪問 /login 輸入測試帳號登入，
確認跳轉至 /profile；未登入直接訪問 /profile 應跳轉至 /login

### 測試（先寫測試，確認失敗後再實作）

- [x] T019 [P] [US1] 建立 LoginEndpoint 整合測試於 `backend/LoginSystem.Api.Tests/Features/Auth/LoginEndpointTests.cs`（正確登入回傳 200 + cookie、錯誤密碼回傳 401、不存在 email 回傳 401、空白欄位回傳 400）
- [x] T020 [P] [US1] 建立 MeEndpoint 整合測試於 `backend/LoginSystem.Api.Tests/Features/Auth/MeEndpointTests.cs`（帶 cookie 回傳 200 + 使用者資料、無 cookie 回傳 401）
- [x] T021 [P] [US1] 建立 loginValidation 單元測試於 `frontend/__tests__/features/auth/loginValidation.test.ts`（空白 email/password、格式錯誤 email、正確輸入）
- [x] T022 [P] [US1] 建立 LoginForm 元件測試於 `frontend/__tests__/features/auth/LoginForm.test.tsx`（表單呈現、驗證訊息顯示、提交行為）

### 實作

- [x] T023 [US1] 建立 LoginEndpoint 於 `backend/LoginSystem.Api/Features/Auth/LoginEndpoint.cs`（POST /api/auth/login，驗證 email/password，成功設定 HttpOnly cookie 回傳 UserResponse，失敗回傳 401）
- [x] T024 [US1] 建立 MeEndpoint 於 `backend/LoginSystem.Api/Features/Auth/MeEndpoint.cs`（GET /api/auth/me，驗證 JWT cookie 回傳 UserResponse，未授權回傳 401）
- [x] T025 [US1] 在 Program.cs 中註冊 LoginEndpoint 與 MeEndpoint 的路由映射於 `backend/LoginSystem.Api/Program.cs`
- [x] T026 [P] [US1] 建立登入表單驗證規則於 `frontend/src/features/auth/validation/loginValidation.ts`（validateEmail、validatePassword、validateLoginForm 函式）
- [x] T027 [P] [US1] 建立 Auth API 呼叫層於 `frontend/src/features/auth/api/authApi.ts`（login、getMe 函式）
- [x] T028 [US1] 建立 useLogin hook 於 `frontend/src/features/auth/hooks/useLogin.ts`（管理登入狀態、呼叫 authApi.login、處理錯誤與跳轉）
- [x] T029 [US1] 建立 useAuth hook 於 `frontend/src/features/auth/hooks/useAuth.ts`（呼叫 authApi.getMe 檢查登入狀態、回傳 user/loading/error）
- [x] T030 [US1] 建立 LoginForm 元件於 `frontend/src/features/auth/components/LoginForm.tsx`（email/password 輸入框、登入按鈕、即時驗證錯誤顯示、API 錯誤顯示）
- [x] T031 [US1] 建立登入頁面於 `frontend/app/login/page.tsx`（組合 LoginForm 元件，已登入跳轉至 /profile）
- [x] T032 [US1] 建立 Next.js proxy 於 `frontend/proxy.ts`（未登入訪問 /profile 跳轉 /login，已登入訪問 /login 跳轉 /profile）
- [x] T033 [US1] 建立首頁於 `frontend/app/page.tsx`（根據登入狀態跳轉至 /login 或 /profile）
- [x] T034 [US1] 建立根 layout 於 `frontend/app/layout.tsx`（HTML 結構、繁體中文 lang 設定）
- [x] T035 [US1] 設定前端環境變數 `frontend/.env.local`（NEXT_PUBLIC_API_URL=http://localhost:5262）

**檢查點**: 此時使用者故事 1 與 5 應可完整獨立運作與測試

---

## Phase 4: 使用者故事 2 — 檢視個人資料頁（優先級：P2）

**目標**: 已登入使用者可在個人資料頁看到自己的 email 與建立時間

**獨立測試**: 登入後訪問 /profile，確認顯示正確的 email 與
帳號建立時間

### 測試

- [x] T036 [P] [US2] 建立 ProfileCard 元件測試於 `frontend/__tests__/features/auth/ProfileCard.test.tsx`（正確顯示 email 與建立時間、loading 狀態）

### 實作

- [x] T037 [US2] 建立 ProfileCard 元件於 `frontend/src/features/auth/components/ProfileCard.tsx`（顯示 email、格式化建立時間顯示）
- [x] T038 [US2] 建立個人資料頁面於 `frontend/app/profile/page.tsx`（組合 ProfileCard，使用 useAuth 取得使用者資料）

**檢查點**: 此時使用者故事 1、2、5 應可完整獨立運作

---

## Phase 5: 使用者故事 3 — 登出（優先級：P2）

**目標**: 已登入使用者可點擊登出按鈕安全結束工作階段

**獨立測試**: 登入後在個人資料頁點擊登出，確認跳轉回 /login
且無法再訪問 /profile

### 測試

- [ ] T039 [P] [US3] 建立 LogoutEndpoint 整合測試於 `backend/LoginSystem.Api.Tests/Features/Auth/LogoutEndpointTests.cs`（帶 cookie 登出回傳 204 + 清除 cookie、無 cookie 回傳 401）
- [ ] T040 [P] [US3] 建立 useLogin hook 測試（補充登出相關）於 `frontend/__tests__/features/auth/useLogin.test.ts`（登出呼叫、狀態清除、跳轉行為）

### 實作

- [ ] T041 [US3] 建立 LogoutEndpoint 於 `backend/LoginSystem.Api/Features/Auth/LogoutEndpoint.cs`（POST /api/auth/logout，清除 auth_token cookie，回傳 204）
- [ ] T042 [US3] 在 Program.cs 中註冊 LogoutEndpoint 路由映射於 `backend/LoginSystem.Api/Program.cs`
- [ ] T043 [US3] 擴充 Auth API 呼叫層新增 logout 函式於 `frontend/src/features/auth/api/authApi.ts`
- [ ] T044 [US3] 建立 useLogout hook 於 `frontend/src/features/auth/hooks/useLogout.ts`（呼叫 authApi.logout、清除前端狀態、跳轉至 /login）
- [ ] T045 [US3] 在 ProfileCard 元件中加入登出按鈕於 `frontend/src/features/auth/components/ProfileCard.tsx`（使用 useLogout hook）

**檢查點**: 此時使用者故事 1、2、3、5 應可完整獨立運作

---

## Phase 6: 使用者故事 4 — 持久化登入狀態（優先級：P3）

**目標**: 關閉瀏覽器後重新打開仍維持登入狀態

**獨立測試**: 登入後關閉瀏覽器視窗，重新打開訪問 /profile，
確認仍維持登入狀態

### 測試

- [ ] T046 [US4] 建立 JWT cookie 持久化整合測試於 `backend/LoginSystem.Api.Tests/Features/Auth/LoginEndpointTests.cs`（驗證 cookie 的 Max-Age 為 604800 秒、HttpOnly 與 Secure 旗標、SameSite=Lax 設定）

### 實作

- [ ] T047 [US4] 驗證並確認 LoginEndpoint 設定的 cookie 屬性正確於 `backend/LoginSystem.Api/Features/Auth/LoginEndpoint.cs`（Max-Age=604800、HttpOnly=true、Secure=true、SameSite=Lax）
- [ ] T048 [US4] 驗證 middleware 正確處理持久化 cookie 的認證流程於 `frontend/src/middleware.ts`（帶有效 cookie 時允許訪問 /profile）

**檢查點**: 所有使用者故事應可完整獨立運作

---

## Phase 7: 收尾與跨切面關注

**目的**: 影響多個使用者故事的改善項目

- [ ] T049 [P] 跨瀏覽器測試驗證：在 Chrome、Firefox、Edge、Safari 最新版本上手動驗證登入頁與個人資料頁的呈現一致性
- [ ] T050 [P] 程式碼清理與重構：移除未使用的 import、確認所有檔案不超過 150 行
- [ ] T051 執行 quickstart.md 驗證：依照 `specs/001-user-login/quickstart.md` 從零啟動系統，確認所有步驟可正常執行
- [ ] T052 [P] 安全性檢查：確認密碼未以明文記錄於 log、錯誤訊息不洩漏內部細節、cookie 屬性正確

---

## 依賴關係與執行順序

### 階段依賴

- **初始設定（Phase 1）**: 無依賴，可立即開始
- **基礎建設（Phase 2）**: 依賴 Phase 1 完成，**阻斷**所有使用者故事
- **使用者故事（Phase 3–6）**: 皆依賴 Phase 2 完成
  - 依優先順序執行：P1 → P2 → P3
- **收尾（Phase 7）**: 依賴所有使用者故事完成

### 使用者故事依賴

- **US1 + US5（P1）**: Phase 2 完成後即可開始，無其他故事依賴
- **US2（P2）**: 依賴 US1（需要 useAuth hook 與 MeEndpoint）
- **US3（P2）**: 依賴 US2（登出按鈕位於 ProfileCard 元件）
- **US4（P3）**: 依賴 US1（驗證 cookie 持久化行為）

### 各使用者故事內部順序

- 測試先寫，確認失敗後再實作
- 後端 endpoint 先於前端頁面
- 驗證規則 → API 呼叫層 → hook → 元件 → 頁面
- 核心實作完成後再整合

### 平行執行機會

- Phase 1: T003、T004 可平行
- Phase 2: T012、T016、T017 可平行
- Phase 3 測試: T019、T020、T021、T022 可全部平行
- Phase 3 實作: T026、T027 可平行
- Phase 4 與 Phase 5 的測試可平行（T036、T039、T040）

---

## 平行執行範例：使用者故事 1

```bash
# 同時啟動所有 US1 測試任務：
Task: "建立 LoginEndpoint 整合測試於 backend/.../LoginEndpointTests.cs"
Task: "建立 MeEndpoint 整合測試於 backend/.../MeEndpointTests.cs"
Task: "建立 loginValidation 單元測試於 frontend/...loginValidation.test.ts"
Task: "建立 LoginForm 元件測試於 frontend/.../LoginForm.test.tsx"

# 同時啟動前端驗證與 API 層（無依賴）：
Task: "建立登入表單驗證規則於 frontend/.../loginValidation.ts"
Task: "建立 Auth API 呼叫層於 frontend/.../authApi.ts"
```

---

## 實作策略

### MVP 優先（僅使用者故事 1 + 5）

1. 完成 Phase 1: 初始設定
2. 完成 Phase 2: 基礎建設（關鍵——阻斷所有故事）
3. 完成 Phase 3: 使用者故事 1 + 5
4. **停止並驗證**: 獨立測試登入與存取保護功能
5. 可部署/展示

### 增量交付

1. 初始設定 + 基礎建設 → 基礎就緒
2. 使用者故事 1 + 5 → 獨立測試 → 部署/展示（MVP！）
3. 使用者故事 2 → 獨立測試 → 部署/展示
4. 使用者故事 3 → 獨立測試 → 部署/展示
5. 使用者故事 4 → 獨立測試 → 部署/展示
6. 每個故事增加價值且不破壞先前故事

---

## 備註

- **EF Core Migration 提醒**：初始 migration 必須在 `dotnet run`
  前手動執行 `dotnet ef migrations add InitialCreate --output-dir Data/Migrations`，
  這是 EF Core Code First 的必要步驟。未來的功能若新增實體或
  修改 schema，也需要產生新的 migration。同時須確保專案已安裝
  `Microsoft.EntityFrameworkCore.Design` 套件。
- [P] 任務 = 不同檔案、無依賴，可平行執行
- [Story] 標籤將任務對應至特定使用者故事以供追蹤
- 每個使用者故事應可獨立完成與測試
- 測試先寫並確認失敗後再實作
- 每個任務或邏輯群組完成後 commit
- 在任何檢查點停下來獨立驗證該故事
- 避免：模糊的任務、同一檔案衝突、破壞獨立性的跨故事依賴
