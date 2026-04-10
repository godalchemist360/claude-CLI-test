# 快速啟動與驗證指南：金融機構前端介面改造

**Branch**: `002-finance-frontend-redesign` | **Date**: 2026-04-10

## 前置條件

- Node.js（已安裝，與現有前端相同版本）
- 後端服務執行中（`http://localhost:5262`），用於驗證登入流程
- 前端環境變數已設定（`frontend/.env.local`）

## 啟動步驟

### 1. 安裝前端依賴

```bash
cd frontend
npm install
```

### 2. 啟動前端開發伺服器

```bash
npm run dev
```

啟動後在瀏覽器開啟 `http://localhost:3000`（或終端顯示的 port）。

**注意（憲法原則 VI — 啟動與驗證分離）**: 開發伺服器為長時間
執行的程序。AI 代理在確認伺服器啟動成功後，應立即停止或改用
背景執行，以進行後續驗證步驟。

### 3. 啟動後端服務（如尚未啟動）

```bash
cd backend/LoginSystem.Api
dotnet run
```

後端預設執行於 `http://localhost:5262`。

## 驗證情境

### 情境 1：登入頁視覺驗證

1. 開啟 `http://localhost:3000/login`
2. 確認以下視覺元素：
   - 頁面採左右分割佈局（左側品牌區 + 右側表單區）
   - 左側顯示「富盛金融 Prospera Finance」品牌名稱與標語
   - 右側顯示登入表單，標題為「帳戶登入」
   - 表單下方有安全聲明「您的連線受到加密保護」搭配盾牌圖示
   - 整體配色為深藍主色，明亮專業

### 情境 2：登入功能驗證

1. 在登入頁輸入測試帳號（test@example.com / password123）
2. 點擊「安全登入」按鈕
3. 確認成功跳轉至 `/profile`
4. 確認個人資料頁視覺風格與登入頁一致

### 情境 3：錯誤訊息驗證

1. 在登入頁不輸入任何內容，點擊「安全登入」
2. 確認顯示「請輸入您的電子郵件地址」與「請輸入您的帳戶密碼」
3. 輸入錯誤密碼，點擊「安全登入」
4. 確認顯示專業語調的錯誤訊息

### 情境 4：跨瀏覽器驗證

分別在 Chrome、Firefox、Edge、Safari 開啟登入頁與個人資料頁，
確認視覺呈現一致。

### 情境 5：既有測試驗證

```bash
cd frontend
npm test
```

所有既有測試必須通過。

## 測試帳號

| Email | 密碼 | 說明 |
|-------|------|------|
| test@example.com | password123 | 一般測試帳號 |
| admin@example.com | admin123 | 管理員測試帳號 |

## 環境變數

| 變數名稱 | 值 | 檔案 |
|----------|-----|------|
| NEXT_PUBLIC_API_URL | http://localhost:5262 | frontend/.env.local |

## 已知的環境差異

- Next.js 16 將 `middleware.ts` 更名為 `proxy.ts`，使用具名匯出
  `proxy`（非預設匯出）。
- `@/*` 路徑別名對應專案根目錄 `./`，因此 import 路徑為
  `@/src/features/...` 而非 `@/features/...`。
