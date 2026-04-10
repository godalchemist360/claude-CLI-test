using LoginSystem.Api.Data;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace LoginSystem.Api.Tests.TestFixtures;

/// <summary>
/// 測試用 WebApplicationFactory，使用 in-memory 資料庫
/// 取代實際的 PostgreSQL 連線。
/// </summary>
public class ApiTestFixture : WebApplicationFactory<Program>
{
    private readonly string _dbName = "TestDb_" + Guid.NewGuid();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");

        // 提供測試用 JWT 設定
        builder.UseSetting("Jwt:SecretKey",
            "TestOnly_JwtSecret_AtLeast32Characters_Long!");
        builder.UseSetting("Jwt:Issuer", "LoginSystem");
        builder.UseSetting("Jwt:ExpirationDays", "7");

        var dbName = _dbName;
        builder.ConfigureServices(services =>
        {
            // 移除所有 DbContext 與 EF Core 相關服務
            var toRemove = services
                .Where(d =>
                    d.ServiceType.FullName?.Contains(
                        "EntityFramework") == true ||
                    d.ServiceType.FullName?.Contains(
                        "DbContext") == true ||
                    d.ImplementationType?.FullName?.Contains(
                        "EntityFramework") == true ||
                    d.ImplementationType?.FullName?.Contains(
                        "Npgsql") == true)
                .ToList();

            foreach (var d in toRemove)
                services.Remove(d);

            services.AddDbContext<AppDbContext>(options =>
                options.UseInMemoryDatabase(dbName));
        });
    }

    /// <summary>
    /// 建立包含 seed data 的測試用 HttpClient。
    /// </summary>
    public async Task<HttpClient> CreateSeededClientAsync()
    {
        var client = CreateClient();

        using var scope = Services.CreateScope();
        var context = scope.ServiceProvider
            .GetRequiredService<AppDbContext>();
        await context.Database.EnsureCreatedAsync();
        await SeedData.InitializeAsync(context);

        return client;
    }
}
