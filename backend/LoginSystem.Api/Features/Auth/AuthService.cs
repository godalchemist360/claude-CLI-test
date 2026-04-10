using LoginSystem.Api.Data;
using LoginSystem.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace LoginSystem.Api.Features.Auth;

/// <summary>
/// 認證服務，負責驗證使用者的 email 與密碼。
/// </summary>
public class AuthService
{
    private readonly AppDbContext _context;

    public AuthService(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// 驗證使用者憑證。成功回傳 User，失敗回傳 null。
    /// </summary>
    public async Task<User?> ValidateCredentialsAsync(
        string email, string password)
    {
        var user = await _context.Users
            .FirstOrDefaultAsync(u => u.Email == email);

        if (user is null)
        {
            return null;
        }

        var isPasswordValid = BCrypt.Net.BCrypt.Verify(
            password, user.PasswordHash);

        return isPasswordValid ? user : null;
    }
}
