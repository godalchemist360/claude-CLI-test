# API 合約：認證（Auth）

**日期**: 2026-04-09
**基礎路徑**: `/api/auth`

## POST /api/auth/login

使用者登入，驗證 email 與密碼。

**Request Body** (`application/json`):

```json
{
  "email": "alice@example.com",
  "password": "P@ssw0rd123"
}
```

| 欄位 | 型別 | 必填 | 說明 |
|------|------|------|------|
| email | string | 是 | 使用者 email |
| password | string | 是 | 使用者密碼（明文） |

**成功回應** (`200 OK`):

```json
{
  "email": "alice@example.com",
  "createdAt": "2026-04-09T08:00:00Z"
}
```

- 回應同時設定 HttpOnly cookie `auth_token`，包含 JWT。
- Cookie 屬性：`HttpOnly; Secure; SameSite=Lax; Path=/;
  Max-Age=604800`（7 天）。

**失敗回應** (`401 Unauthorized`):

```json
{
  "message": "帳號或密碼錯誤"
}
```

- 無論 email 不存在或密碼錯誤，皆回傳相同訊息。

**驗證失敗回應** (`400 Bad Request`):

```json
{
  "errors": {
    "email": ["Email 為必填欄位"],
    "password": ["密碼為必填欄位"]
  }
}
```

---

## POST /api/auth/logout

登出，清除認證 cookie。

**Request**: 無 body（需攜帶 `auth_token` cookie）。

**成功回應** (`204 No Content`):

- 清除 `auth_token` cookie（設定 `Max-Age=0`）。
- 無回應 body。

**未登入回應** (`401 Unauthorized`):

```json
{
  "message": "未授權"
}
```

---

## GET /api/auth/me

取得當前登入使用者的資料。

**Request**: 無 body（需攜帶 `auth_token` cookie）。

**成功回應** (`200 OK`):

```json
{
  "email": "alice@example.com",
  "createdAt": "2026-04-09T08:00:00Z"
}
```

**未登入回應** (`401 Unauthorized`):

```json
{
  "message": "未授權"
}
```

---

## 共通規範

**認證方式**: 透過名為 `auth_token` 的 HttpOnly cookie 攜帶
JWT。所有需認證的 endpoint（logout、me）需驗證此 cookie。

**日期格式**: ISO 8601 UTC（`yyyy-MM-ddTHH:mm:ssZ`）。

**錯誤回應格式**: 所有錯誤回應使用一致的 JSON 結構：
- 驗證錯誤：`{ "errors": { "field": ["message"] } }`
- 業務錯誤/認證錯誤：`{ "message": "描述" }`

**CORS**: 允許前端 origin 攜帶 credentials（cookie）。
