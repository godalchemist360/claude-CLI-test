namespace LoginSystem.Api.Models;

/// <summary>
/// 使用者實體，代表系統中的一個帳號。
/// </summary>
public class User
{
    /// <summary>唯一識別碼</summary>
    public Guid Id { get; set; }

    /// <summary>使用者 email（唯一）</summary>
    public required string Email { get; set; }

    /// <summary>BCrypt 雜湊後的密碼</summary>
    public required string PasswordHash { get; set; }

    /// <summary>帳號建立時間（UTC）</summary>
    public DateTime CreatedAt { get; set; }
}
