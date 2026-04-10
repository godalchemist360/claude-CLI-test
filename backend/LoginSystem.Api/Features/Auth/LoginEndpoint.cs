using LoginSystem.Api.Models;

namespace LoginSystem.Api.Features.Auth;

/// <summary>
/// POST /api/auth/login 端點。
/// 驗證 email 與密碼，成功則設定 HttpOnly cookie 並回傳使用者資料。
/// </summary>
public static class LoginEndpoint
{
    public static void Map(WebApplication app)
    {
        app.MapPost("/api/auth/login", HandleAsync);
    }

    private static async Task<IResult> HandleAsync(
        LoginRequest request,
        AuthService authService,
        JwtTokenService jwtTokenService,
        HttpContext httpContext)
    {
        // 欄位驗證
        var validationErrors = ValidateRequest(request);
        if (validationErrors.Count > 0)
        {
            return Results.BadRequest(
                new ValidationErrorResponse(validationErrors));
        }

        // 驗證憑證
        var user = await authService.ValidateCredentialsAsync(
            request.Email, request.Password);

        if (user is null)
        {
            return Results.Json(
                new ErrorResponse(AuthConstants.InvalidCredentialsMessage),
                statusCode: StatusCodes.Status401Unauthorized);
        }

        // 產生 JWT 並設定 cookie
        var token = jwtTokenService.GenerateToken(user);
        SetAuthCookie(httpContext, token);

        return Results.Ok(new UserResponse(user.Email, user.CreatedAt));
    }

    private static Dictionary<string, string[]> ValidateRequest(
        LoginRequest request)
    {
        var errors = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(request.Email))
        {
            errors["Email"] = ["Email 為必填欄位"];
        }

        if (string.IsNullOrWhiteSpace(request.Password))
        {
            errors["Password"] = ["密碼為必填欄位"];
        }

        return errors;
    }

    private static void SetAuthCookie(
        HttpContext httpContext, string token)
    {
        var isHttps = httpContext.Request.IsHttps;

        httpContext.Response.Cookies.Append(
            AuthConstants.CookieName,
            token,
            new CookieOptions
            {
                HttpOnly = true,
                Secure = isHttps,
                SameSite = SameSiteMode.Lax,
                MaxAge = TimeSpan.FromSeconds(
                    AuthConstants.CookieMaxAgeSeconds),
                Path = AuthConstants.CookiePath
            });
    }
}
