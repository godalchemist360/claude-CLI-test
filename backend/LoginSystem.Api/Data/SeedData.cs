using LoginSystem.Api.Models;

namespace LoginSystem.Api.Data;

/// <summary>
/// 測試帳號 seed data，在應用程式啟動時建立預設使用者。
/// </summary>
public static class SeedData
{
    /// <summary>
    /// 若資料庫中尚無使用者，建立兩個測試帳號。
    /// </summary>
    public static async Task InitializeAsync(AppDbContext context)
    {
        if (context.Users.Any())
        {
            return; // 已有資料，跳過 seed
        }

        var users = new List<User>
        {
            new()
            {
                Id = Guid.NewGuid(),
                Email = "alice@example.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("P@ssw0rd123"),
                CreatedAt = DateTime.UtcNow
            },
            new()
            {
                Id = Guid.NewGuid(),
                Email = "bob@example.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("P@ssw0rd456"),
                CreatedAt = DateTime.UtcNow
            }
        };

        context.Users.AddRange(users);
        await context.SaveChangesAsync();
    }
}
