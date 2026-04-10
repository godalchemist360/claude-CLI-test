# 資料模型：金融機構前端介面改造

**Branch**: `002-finance-frontend-redesign` | **Date**: 2026-04-10

## 概要

本功能不涉及任何資料模型變更。所有改造僅限於前端視覺層。

## 既有實體（參考用，不修改）

### User（使用者）

由 specs/001-user-login/ 定義，本功能維持不變。

| 屬性 | 型別 | 說明 |
|------|------|------|
| Id | int | 唯一識別碼 |
| Email | string | 電子郵件（唯一） |
| PasswordHash | string | BCrypt 密碼雜湊 |
| CreatedAt | DateTime | 帳號建立時間（UTC） |

### 前端型別定義（不修改）

```typescript
// frontend/src/features/auth/types/auth.ts — 維持不變
interface UserProfile {
  email: string;
  createdAt: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}
```

## API 合約（不修改）

| 端點 | 方法 | 用途 |
|------|------|------|
| /api/auth/login | POST | 登入驗證 |
| /api/auth/me | GET | 取得當前使用者資料 |

所有 API 合約維持 specs/001-user-login/ 定義，前端改造不影響。
