using System.ComponentModel.DataAnnotations;

namespace LoginSystem.Api.Features.Auth;

/// <summary>登入請求</summary>
public record LoginRequest
{
    [Required(ErrorMessage = "Email 為必填欄位")]
    [EmailAddress(ErrorMessage = "Email 格式錯誤")]
    public required string Email { get; init; }

    [Required(ErrorMessage = "密碼為必填欄位")]
    public required string Password { get; init; }
}

/// <summary>使用者資料回應（登入成功 / 取得當前使用者）</summary>
public record UserResponse(string Email, DateTime CreatedAt);

/// <summary>錯誤訊息回應</summary>
public record ErrorResponse(string Message);

/// <summary>欄位驗證錯誤回應</summary>
public record ValidationErrorResponse(
    Dictionary<string, string[]> Errors
);
