# 實作計畫：使用者登入系統（User Login System）

**分支**: `001-user-login` | **日期**: 2026-04-09 | **規格**: [spec.md](spec.md)
**輸入**: 功能規格 `specs/001-user-login/spec.md`

## 摘要

建立一個前後端分離的使用者登入系統。後端使用 .NET 10 Minimal
API 搭配 EF Core Code First 與 PostgreSQL，提供登入、登出、
取得當前使用者三個 REST API endpoint。前端使用 Next.js App
Router，提供登入頁與個人資料頁。登入狀態透過 HttpOnly cookie
中的 JWT 維持，有效期 7 天。

## 技術背景

**語言/版本**: C# / .NET 10（後端）、TypeScript / Node.js（前端）
**主要依賴**: ASP.NET Core Minimal API、Entity Framework Core、
  Npgsql、BCrypt.Net-Next（後端）；Next.js 15、App Router（前端）
**儲存**: PostgreSQL
**測試**: xUnit + WebApplicationFactory（後端）、
  Jest + React Testing Library（前端）
**目標平台**: Docker 容器化部署（後端 API 服務 + 前端 Next.js 應用）
**專案類型**: Web 應用（前後端分離）
**效能目標**: 登入 API 回應 < 500ms、前端 LCP < 2.5s
**限制**: 桌面瀏覽器優先、介面固定繁體中文
**規模**: 單一使用者登入功能、seed data 兩個測試帳號

## 憲法合規檢查

*關卡：必須在 Phase 0 研究前通過。Phase 1 設計後再次檢查。*

| 原則 | 狀態 | 說明 |
|------|------|------|
| I. 程式碼品質與可讀性 | ✅ 通過 | 命名採描述性慣例，無 magic number |
| II. 測試完整性 | ✅ 通過 | 後端 xUnit 整合測試 + 前端 Jest 測試涵蓋所有驗收情境 |
| III. 使用者體驗一致性 | ✅ 通過 | 登入頁與個人資料頁需在 Chrome/Firefox/Edge/Safari 測試 |
| IV. 效能優先 | ✅ 通過 | 無多餘動畫，效能預算 LCP < 2.5s |
| V. 模組化與關注點分離 | ✅ 通過 | 前端按 page/component/hook/api/validation/types 拆分；後端 feature-based 結構，每個 endpoint 獨立檔案 |

## 專案結構

### 文件（本功能）

```text
specs/001-user-login/
├── plan.md              # 本檔案
├── research.md          # Phase 0 研究產出
├── data-model.md        # Phase 1 資料模型
├── quickstart.md        # Phase 1 快速啟動指南
├── contracts/           # Phase 1 API 合約
│   └── auth-api.md
└── tasks.md             # Phase 2 任務清單（由 /speckit-tasks 產生）
```

### 原始碼（專案根目錄）

```text
backend/
├── LoginSystem.Api/
│   ├── Program.cs                    # 應用程式啟動與 middleware 設定
│   ├── appsettings.json
│   ├── appsettings.Development.json
│   ├── Features/
│   │   └── Auth/
│   │       ├── LoginEndpoint.cs      # POST /api/auth/login
│   │       ├── LogoutEndpoint.cs     # POST /api/auth/logout
│   │       ├── MeEndpoint.cs         # GET /api/auth/me
│   │       ├── AuthService.cs        # 驗證邏輯
│   │       ├── JwtTokenService.cs    # JWT 產生與驗證
│   │       ├── AuthDtos.cs           # LoginRequest, LoginResponse, UserResponse
│   │       └── AuthConstants.cs      # Cookie 名稱、過期時間等常數
│   ├── Data/
│   │   ├── AppDbContext.cs           # EF Core DbContext
│   │   ├── Migrations/              # EF Core Migration（自動產生）
│   │   └── SeedData.cs              # 測試帳號 seed data
│   └── Models/
│       └── User.cs                   # User 實體
└── LoginSystem.Api.Tests/
    ├── Features/
    │   └── Auth/
    │       ├── LoginEndpointTests.cs
    │       ├── LogoutEndpointTests.cs
    │       └── MeEndpointTests.cs
    └── TestFixtures/
        └── ApiTestFixture.cs         # WebApplicationFactory 設定

frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx                # 根 layout
│   │   ├── page.tsx                  # 首頁（跳轉至 /login 或 /profile）
│   │   ├── login/
│   │   │   └── page.tsx              # 登入頁（組合子元件）
│   │   └── profile/
│   │       └── page.tsx              # 個人資料頁（組合子元件）
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx     # 登入表單 UI 元件
│   │   │   │   └── ProfileCard.tsx   # 個人資料顯示元件
│   │   │   ├── hooks/
│   │   │   │   ├── useLogin.ts       # 登入邏輯 hook
│   │   │   │   ├── useLogout.ts      # 登出邏輯 hook
│   │   │   │   └── useAuth.ts        # 認證狀態 hook
│   │   │   ├── api/
│   │   │   │   └── authApi.ts        # API 呼叫層
│   │   │   ├── validation/
│   │   │   │   └── loginValidation.ts # 表單驗證規則
│   │   │   └── types/
│   │   │       └── auth.ts           # 型別定義
│   │   └── index.ts                  # 功能匯出
│   ├── shared/
│   │   ├── components/
│   │   │   └── ProtectedRoute.tsx    # 路由保護元件
│   │   └── lib/
│   │       └── apiClient.ts          # HTTP 客戶端封裝
│   └── middleware.ts                 # Next.js middleware（路由保護）
├── __tests__/
│   ├── features/
│   │   └── auth/
│   │       ├── LoginForm.test.tsx
│   │       ├── ProfileCard.test.tsx
│   │       ├── useLogin.test.ts
│   │       └── loginValidation.test.ts
│   └── shared/
│       └── ProtectedRoute.test.tsx
├── next.config.ts
├── package.json
└── tsconfig.json
```

**結構決策**：採用前後端分離架構，`backend/` 與 `frontend/`
各為獨立專案。後端採用 feature-based 資料夾結構（`Features/Auth/`），
每個 endpoint 一個檔案。前端按功能模組拆分（`features/auth/`），
遵循 page → component → hook → api → validation → types
的分層結構。所有檔案控制在 150 行以內。

## 登入狀態有效期決策

**選擇**: JWT 有效期 7 天，透過 HttpOnly Secure cookie 傳遞。

**理由**:
- 7 天是業界針對低風險應用的常見選擇（GitHub 14 天、
  GitLab 7 天、一般 SaaS 7–30 天）。
- 本系統僅有個人資料檢視功能，無敏感操作（如付款、權限變更），
  7 天的有效期在安全性與使用便利性之間取得合理平衡。
- 使用 HttpOnly + Secure + SameSite=Lax cookie 傳遞 JWT，
  防止 XSS 攻擊直接取得 token。
- 不採用 refresh token 機制以維持架構簡單性，符合憲法
  「簡單優於巧妙」原則。

**替代方案考量**:
- Session-based：需要 server-side session store，增加架構
  複雜度且不符前後端分離架構的無狀態特性。
- 短期 JWT + refresh token：對於僅有登入功能的簡單系統過於
  複雜，增加維護成本但收益有限。
- localStorage 儲存 JWT：存在 XSS 攻擊風險，不符非功能需求。

## 複雜度追蹤

> 本次無需記錄違規項目，所有設計皆符合憲法原則。
