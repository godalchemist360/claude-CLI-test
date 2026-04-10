namespace LoginSystem.Api.Features.Auth;

/// <summary>
/// 認證相關常數定義。
/// </summary>
public static class AuthConstants
{
    /// <summary>認證 cookie 名稱</summary>
    public const string CookieName = "auth_token";

    /// <summary>JWT 預設有效天數</summary>
    public const int DefaultExpirationDays = 7;

    /// <summary>Cookie 路徑</summary>
    public const string CookiePath = "/";

    /// <summary>Cookie Max-Age（秒），7 天 = 604800 秒</summary>
    public const int CookieMaxAgeSeconds = 7 * 24 * 60 * 60;

    /// <summary>登入失敗統一錯誤訊息（避免帳號列舉攻擊）</summary>
    public const string InvalidCredentialsMessage = "帳號或密碼錯誤";

    /// <summary>未授權錯誤訊息</summary>
    public const string UnauthorizedMessage = "未授權";
}
