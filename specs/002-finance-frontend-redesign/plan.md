# Implementation Plan: 金融機構前端介面改造

**Branch**: `002-finance-frontend-redesign` | **Date**: 2026-04-10 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-finance-frontend-redesign/spec.md`

## Summary

在不改動任何後端的前提下，將現有開發者風格的前端介面改造為符合金融
機構標準的專業視覺體驗。主要工作包含：建立以 CSS 變數為基礎的設計
系統、使用 CSS Modules 重構所有元件樣式、建立品牌識別元件（頁首、
頁尾、品牌視覺區）、將登入頁改為左右分割佈局、統一文案語調、並確保
所有既有功能不受影響。

## Technical Context

**Language/Version**: TypeScript 5.x（前端）
**Framework**: Next.js 16.2.3（App Router）、React 19.2.4
**Primary Dependencies**: next/font（Google Fonts 自託管）
**Storage**: N/A（本功能不涉及資料儲存變更）
**Testing**: Jest 30 + @testing-library/react（既有測試須持續通過）
**Target Platform**: 桌面瀏覽器（Chrome、Firefox、Edge、Safari 最新版）
**Project Type**: Web application（前端改造）
**Performance Goals**: LCP < 2.5s、CLS < 0.1、INP < 200ms（不得退化 >10%）
**Constraints**: 不使用 Tailwind CSS；CSS 變數 + CSS Modules；
next/font 自託管 Google Fonts；單一檔案 ≤ 150 行
**Scale/Scope**: 2 個頁面（/login、/profile）+ 全站設計系統

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| 原則 | 狀態 | 說明 |
|------|------|------|
| I. 程式碼品質與可讀性 | ✅ 通過 | CSS 變數使用具名 token；CSS Modules 提供語義化 class 名稱 |
| II. 測試完整性 | ✅ 通過 | 既有 Jest 測試必須全部通過（FR-008）；新元件為純視覺，不含業務邏輯 |
| III. 使用者體驗一致性 | ✅ 通過 | 設計系統確保跨頁面一致；跨瀏覽器驗證為明確需求（FR-007） |
| IV. 效能優先 | ✅ 通過 | next/font 零外部請求；CSS Modules 支援 tree-shaking；效能不退化 >10%（SC-006） |
| V. 模組化與關注點分離 | ✅ 通過 | 設計 token 獨立檔案、每個元件獨立 CSS Module、頁面僅組合子元件 |
| VI. 環境可驗證性 | ✅ 通過 | Next.js 16 版本鎖定；字型透過 next/font 管理，無外部 CDN 依賴 |

## Project Structure

### Documentation (this feature)

```text
specs/002-finance-frontend-redesign/
├── plan.md              # 本文件
├── research.md          # 設計決策研究
├── quickstart.md        # 快速啟動與驗證指南
└── checklists/
    └── requirements.md  # 規格品質檢查清單
```

### Source Code (repository root)

```text
frontend/
├── app/
│   ├── layout.tsx               # [修改] 更新字型、全站品牌色
│   ├── globals.css              # [修改] 設計系統 CSS 變數定義
│   ├── login/
│   │   ├── page.tsx             # [修改] 左右分割佈局
│   │   └── page.module.css      # [新增] 登入頁樣式
│   └── profile/
│       ├── page.tsx             # [修改] 品牌一致佈局
│       └── page.module.css      # [新增] 個人資料頁樣式
├── src/
│   ├── features/auth/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx        # [修改] 移除 inline styles，使用 CSS Modules
│   │   │   ├── LoginForm.module.css # [新增] 登入表單樣式
│   │   │   ├── ProfileCard.tsx      # [修改] 移除 inline styles，使用 CSS Modules
│   │   │   └── ProfileCard.module.css # [新增] 個人資料卡樣式
│   │   ├── hooks/               # [不變] useAuth.ts、useLogin.ts
│   │   ├── api/                 # [不變] authApi.ts
│   │   ├── types/               # [不變] auth.ts
│   │   └── validation/
│   │       └── loginValidation.ts # [修改] 文案語調調整
│   └── shared/
│       ├── components/
│       │   ├── Header.tsx           # [新增] 頁首元件（支援極簡/完整模式）
│       │   ├── Header.module.css    # [新增] 頁首樣式
│       │   ├── Footer.tsx           # [新增] 頁尾元件
│       │   ├── Footer.module.css    # [新增] 頁尾樣式
│       │   ├── BrandPanel.tsx       # [新增] 登入頁左側品牌視覺區
│       │   ├── BrandPanel.module.css # [新增] 品牌視覺區樣式
│       │   ├── SecurityBadge.tsx    # [新增] 安全信任標記
│       │   └── SecurityBadge.module.css # [新增] 安全標記樣式
│       ├── styles/
│       │   └── tokens.css           # [新增] 設計系統 token 定義（被 globals.css import）
│       └── lib/
│           └── apiClient.ts         # [不變]
└── __tests__/                   # [不變] 既有測試須持續通過
```

**Structure Decision**: 延續現有的 feature-based 前端結構。新增的共用
UI 元件（Header、Footer、BrandPanel、SecurityBadge）放在
`src/shared/components/`。設計系統 token 放在 `src/shared/styles/tokens.css`，
由 `globals.css` 引入。每個元件搭配獨立的 `.module.css` 檔案。

## 設計系統規劃

### 色彩系統

採用現代數位銀行風格，以深藍色系為主色傳達信任與專業感：

| Token 名稱 | 用途 | 色彩方向 |
|------------|------|----------|
| `--color-primary` | 主色（按鈕、連結、品牌強調） | 深藍 #1e3a5f |
| `--color-primary-light` | 主色淺版（hover、背景） | 淺藍 #e8f0fe |
| `--color-primary-dark` | 主色深版（active 狀態） | 深藍 #142d4c |
| `--color-accent` | 輔助色（漸層點綴） | 金色 #c9a84c |
| `--color-success` | 成功 | 綠色 #16a34a |
| `--color-error` | 錯誤 | 紅色 #dc2626 |
| `--color-warning` | 警告 | 琥珀色 #d97706 |
| `--color-info` | 資訊 | 藍色 #2563eb |
| `--color-neutral-50` ~ `900` | 中性色階 | 灰色系 |

### 字型階層

使用 `next/font` 載入 Noto Sans TC（中文主體）與 Inter（英文/數字）：

| Token 名稱 | 用途 | 大小 / 粗細 |
|------------|------|-------------|
| `--font-heading-xl` | 品牌名稱 | 28px / 700 |
| `--font-heading-lg` | 頁面標題 | 24px / 600 |
| `--font-heading-md` | 區段標題 | 20px / 600 |
| `--font-body` | 內文 | 16px / 400 |
| `--font-body-sm` | 次要文字 | 14px / 400 |
| `--font-caption` | 標籤、註解 | 12px / 400 |

### 間距系統

採用 4px 基礎單位（4, 8, 12, 16, 24, 32, 48, 64）。

### 陰影層級

| Token 名稱 | 用途 |
|------------|------|
| `--shadow-sm` | 輸入框、小卡片 |
| `--shadow-md` | 表單區塊、卡片 |
| `--shadow-lg` | 浮動元素、Modal |

## 文案調整對照表

| 位置 | 現有文案 | 改造後文案 |
|------|----------|------------|
| 登入頁標題 | 使用者登入 | 帳戶登入 |
| email 欄位標籤 | 電子郵件 | 電子郵件地址 |
| 密碼欄位標籤 | 密碼 | 帳戶密碼 |
| 登入按鈕 | 登入 | 安全登入 |
| 登入中 | 登入中... | 驗證中，請稍候... |
| 載入中 | 載入中... | 系統載入中，請稍候... |
| 驗證錯誤 - email 空白 | 請輸入電子郵件 | 請輸入您的電子郵件地址 |
| 驗證錯誤 - email 格式 | 電子郵件格式錯誤 | 請輸入有效的電子郵件地址 |
| 驗證錯誤 - 密碼空白 | 請輸入密碼 | 請輸入您的帳戶密碼 |
| API 錯誤 | 登入失敗，請稍後再試 | 登入驗證未通過，請確認您的帳號資訊後重試 |
| 個人資料頁標題 | 個人資料 | 帳戶資訊 |
| 個人資料 - email 標籤 | 電子郵件 | 電子郵件地址 |
| 個人資料 - 建立時間標籤 | 帳號建立時間 | 帳戶建立日期 |
| 網站標題 (metadata) | 使用者登入系統 | 富盛金融 Prospera Finance |
| 安全聲明 | (無) | 您的連線受到加密保護 |
| 品牌標語 | (無) | 值得信賴的數位金融服務 |

## 登入頁佈局設計

```text
┌─────────────────────────────────────────────────────────┐
│ [極簡頁首: 富盛金融 Prospera Finance]                      │
├──────────────────────┬──────────────────────────────────┤
│                      │                                  │
│   ┌──────────────┐   │  ┌────────────────────────────┐  │
│   │  [品牌標誌]   │   │  │  帳戶登入                    │  │
│   │  占位符       │   │  │                              │  │
│   │              │   │  │  電子郵件地址                  │  │
│   │  富盛金融     │   │  │  ┌──────────────────────┐    │  │
│   │  Prospera    │   │  │  │                      │    │  │
│   │  Finance     │   │  │  └──────────────────────┘    │  │
│   │              │   │  │                              │  │
│   │  值得信賴的   │   │  │  帳戶密碼                    │  │
│   │  數位金融服務 │   │  │  ┌──────────────────────┐    │  │
│   └──────────────┘   │  │  │                      │    │  │
│                      │  │  └──────────────────────┘    │  │
│   (深藍漸層背景)      │  │                              │  │
│                      │  │  [    安全登入    ]           │  │
│                      │  │                              │  │
│                      │  │  🛡 您的連線受到加密保護        │  │
│                      │  └────────────────────────────┘  │
│                      │                                  │
├──────────────────────┴──────────────────────────────────┤
│ [共用頁尾: © 2026 富盛金融 Prospera Finance]               │
└─────────────────────────────────────────────────────────┘
```

- 左側佔 45%：深藍漸層背景 + 品牌標誌 + 品牌標語（純 CSS）
- 右側佔 55%：白色背景 + 登入表單 + 安全標記

## Complexity Tracking

> 無違反憲法之處，不需記錄。
