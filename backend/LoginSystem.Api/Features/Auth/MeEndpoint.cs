using System.Security.Claims;
using LoginSystem.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace LoginSystem.Api.Features.Auth;

/// <summary>
/// GET /api/auth/me 端點。
/// 驗證 JWT cookie，回傳當前登入使用者的資料。
/// </summary>
public static class MeEndpoint
{
    public static void Map(WebApplication app)
    {
        app.MapGet("/api/auth/me", HandleAsync)
            .RequireAuthorization();
    }

    private static async Task<IResult> HandleAsync(
        ClaimsPrincipal user,
        AppDbContext dbContext)
    {
        var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)
            ?? user.FindFirst("sub");

        if (userIdClaim is null ||
            !Guid.TryParse(userIdClaim.Value, out var userId))
        {
            return Results.Json(
                new ErrorResponse(AuthConstants.UnauthorizedMessage),
                statusCode: StatusCodes.Status401Unauthorized);
        }

        var dbUser = await dbContext.Users
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (dbUser is null)
        {
            return Results.Json(
                new ErrorResponse(AuthConstants.UnauthorizedMessage),
                statusCode: StatusCodes.Status401Unauthorized);
        }

        return Results.Ok(
            new UserResponse(dbUser.Email, dbUser.CreatedAt));
    }
}
