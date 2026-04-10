using System.Net;
using System.Net.Http.Json;
using LoginSystem.Api.Features.Auth;
using LoginSystem.Api.Tests.TestFixtures;

namespace LoginSystem.Api.Tests.Features.Auth;

/// <summary>
/// GET /api/auth/me 端點整合測試。
/// 測試情境：帶有效 cookie 回傳使用者資料、無 cookie 回傳 401。
/// </summary>
public class MeEndpointTests : IClassFixture<ApiTestFixture>
{
    private readonly ApiTestFixture _fixture;

    public MeEndpointTests(ApiTestFixture fixture)
    {
        _fixture = fixture;
    }

    [Fact]
    public async Task 帶有效cookie應回傳200與使用者資料()
    {
        var client = await _fixture.CreateSeededClientAsync();

        // 先登入取得 cookie
        var loginRequest = new { Email = "alice@example.com", Password = "P@ssw0rd123" };
        var loginResponse = await client.PostAsJsonAsync("/api/auth/login", loginRequest);
        Assert.Equal(HttpStatusCode.OK, loginResponse.StatusCode);

        // 從 Set-Cookie header 提取 auth_token
        var setCookie = loginResponse.Headers
            .GetValues("Set-Cookie").First();
        var token = setCookie.Split(';')[0]
            .Replace($"{AuthConstants.CookieName}=", "");

        // 手動帶入 cookie 呼叫 /api/auth/me
        var meRequest = new HttpRequestMessage(HttpMethod.Get, "/api/auth/me");
        meRequest.Headers.Add("Cookie", $"{AuthConstants.CookieName}={token}");
        var meResponse = await client.SendAsync(meRequest);

        Assert.Equal(HttpStatusCode.OK, meResponse.StatusCode);

        var body = await meResponse.Content.ReadFromJsonAsync<UserResponse>();
        Assert.NotNull(body);
        Assert.Equal("alice@example.com", body.Email);
    }

    [Fact]
    public async Task 無cookie應回傳401()
    {
        var client = await _fixture.CreateSeededClientAsync();

        var response = await client.GetAsync("/api/auth/me");

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}
