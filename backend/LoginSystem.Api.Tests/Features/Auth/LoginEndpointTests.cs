using System.Net;
using System.Net.Http.Json;
using LoginSystem.Api.Features.Auth;
using LoginSystem.Api.Tests.TestFixtures;

namespace LoginSystem.Api.Tests.Features.Auth;

/// <summary>
/// POST /api/auth/login 端點整合測試。
/// 測試情境：正確登入、錯誤密碼、不存在 email、空白欄位。
/// </summary>
public class LoginEndpointTests : IClassFixture<ApiTestFixture>
{
    private readonly ApiTestFixture _fixture;

    public LoginEndpointTests(ApiTestFixture fixture)
    {
        _fixture = fixture;
    }

    [Fact]
    public async Task 正確帳號密碼應回傳200與cookie()
    {
        var client = await _fixture.CreateSeededClientAsync();
        var request = new { Email = "alice@example.com", Password = "P@ssw0rd123" };

        var response = await client.PostAsJsonAsync("/api/auth/login", request);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var body = await response.Content.ReadFromJsonAsync<UserResponse>();
        Assert.NotNull(body);
        Assert.Equal("alice@example.com", body.Email);

        // 驗證回應包含 Set-Cookie header
        Assert.True(
            response.Headers.Contains("Set-Cookie") ||
            response.Content.Headers.Contains("Set-Cookie"),
            "回應應包含 Set-Cookie header");
    }

    [Fact]
    public async Task 錯誤密碼應回傳401()
    {
        var client = await _fixture.CreateSeededClientAsync();
        var request = new { Email = "alice@example.com", Password = "WrongPassword" };

        var response = await client.PostAsJsonAsync("/api/auth/login", request);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);

        var body = await response.Content.ReadFromJsonAsync<ErrorResponse>();
        Assert.NotNull(body);
        Assert.Equal(AuthConstants.InvalidCredentialsMessage, body.Message);
    }

    [Fact]
    public async Task 不存在的email應回傳401()
    {
        var client = await _fixture.CreateSeededClientAsync();
        var request = new { Email = "unknown@example.com", Password = "P@ssw0rd123" };

        var response = await client.PostAsJsonAsync("/api/auth/login", request);

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);

        var body = await response.Content.ReadFromJsonAsync<ErrorResponse>();
        Assert.NotNull(body);
        Assert.Equal(AuthConstants.InvalidCredentialsMessage, body.Message);
    }

    [Fact]
    public async Task 空白欄位應回傳400()
    {
        var client = await _fixture.CreateSeededClientAsync();
        var request = new { Email = "", Password = "" };

        var response = await client.PostAsJsonAsync("/api/auth/login", request);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }
}
