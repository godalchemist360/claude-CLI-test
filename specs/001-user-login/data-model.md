# 資料模型：使用者登入系統

**日期**: 2026-04-09
**分支**: `001-user-login`

## 實體

### User（使用者）

代表系統中的一個帳號。

| 欄位 | 型別 | 限制 | 說明 |
|------|------|------|------|
| Id | Guid | PK, 自動產生 | 唯一識別碼 |
| Email | string | 必填, 唯一, 最大長度 256 | 使用者 email |
| PasswordHash | string | 必填, 最大長度 256 | BCrypt 雜湊後的密碼 |
| CreatedAt | DateTime (UTC) | 必填, 預設為建立時間 | 帳號建立時間 |

**索引**:
- `IX_Users_Email`：Email 欄位的唯一索引，加速登入查詢。

**驗證規則**:
- Email 必須符合標準 email 格式。
- Email 在系統中必須唯一（資料庫層級 unique constraint）。
- PasswordHash 由系統產生，不接受外部輸入。

**狀態轉換**: 無。User 實體在本系統中沒有狀態變化
（無啟用/停用、無刪除）。

## Seed Data

系統啟動時預先建立以下測試帳號：

| Email | 密碼（明文，僅用於測試） | 說明 |
|-------|--------------------------|------|
| alice@example.com | P@ssw0rd123 | 測試帳號 A |
| bob@example.com | P@ssw0rd456 | 測試帳號 B |

密碼在 seed data 中以 BCrypt 雜湊後儲存，明文密碼僅記錄於
本文件供手動測試使用。

## 關聯圖

```text
┌─────────────────────┐
│       User          │
├─────────────────────┤
│ Id: Guid (PK)       │
│ Email: string (UQ)  │
│ PasswordHash: string│
│ CreatedAt: DateTime  │
└─────────────────────┘
```

本系統僅有單一實體，無實體間關聯。
