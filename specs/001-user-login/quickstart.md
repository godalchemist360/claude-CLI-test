# 快速啟動指南：使用者登入系統

**日期**: 2026-04-09
**分支**: `001-user-login`

## 前置需求

- .NET 10 SDK
- Node.js 20+ 與 npm
- PostgreSQL 16+（或透過 Docker）
- Git

## 1. 啟動資料庫

使用 Docker 啟動 PostgreSQL（如已有本地 PostgreSQL 可跳過）：

```bash
docker run -d \
  --name login-system-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=login_system \
  -p 5432:5432 \
  postgres:16
```

## 2. 啟動後端

```bash
cd backend/LoginSystem.Api

# 還原依賴
dotnet restore

# 執行 EF Core migration（首次執行自動建立資料表與 seed data）
dotnet run
```

後端預設執行於 `http://localhost:5000`。

**驗證後端運作**：

```bash
# 登入測試帳號
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"P@ssw0rd123"}' \
  -c cookies.txt

# 取得當前使用者
curl http://localhost:5000/api/auth/me -b cookies.txt
```

預期回傳 `{"email":"alice@example.com","createdAt":"..."}`.

## 3. 啟動前端

```bash
cd frontend

# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev
```

前端預設執行於 `http://localhost:3000`。

**驗證前端運作**：

1. 開啟瀏覽器訪問 `http://localhost:3000`。
2. 應自動跳轉至 `/login`。
3. 輸入 `alice@example.com` / `P@ssw0rd123`。
4. 點擊登入，應跳轉至 `/profile` 顯示 email 與建立時間。
5. 點擊登出，應跳轉回 `/login`。

## 4. 執行測試

```bash
# 後端測試
cd backend/LoginSystem.Api.Tests
dotnet test

# 前端測試
cd frontend
npm test
```

## 測試帳號

| Email | 密碼 |
|-------|------|
| alice@example.com | P@ssw0rd123 |
| bob@example.com | P@ssw0rd456 |

## 環境變數

### 後端（appsettings.json 或環境變數）

| 變數 | 預設值 | 說明 |
|------|--------|------|
| ConnectionStrings__DefaultConnection | Host=localhost;Database=login_system;Username=postgres;Password=postgres | PostgreSQL 連線字串 |
| Jwt__SecretKey | （開發用預設值） | JWT 簽署金鑰 |
| Jwt__Issuer | LoginSystem | JWT 發行者 |
| Jwt__ExpirationDays | 7 | JWT 有效天數 |

### 前端（.env.local）

| 變數 | 預設值 | 說明 |
|------|--------|------|
| NEXT_PUBLIC_API_URL | http://localhost:5000 | 後端 API 基礎網址 |
