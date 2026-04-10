using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using LoginSystem.Api.Models;
using Microsoft.IdentityModel.Tokens;

namespace LoginSystem.Api.Features.Auth;

/// <summary>
/// JWT token 的產生與設定讀取。
/// </summary>
public class JwtTokenService
{
    private readonly string _secretKey;
    private readonly string _issuer;
    private readonly int _expirationDays;

    public JwtTokenService(IConfiguration configuration)
    {
        _secretKey = configuration["Jwt:SecretKey"]
            ?? throw new InvalidOperationException(
                "JWT SecretKey 未設定，請檢查 appsettings");
        _issuer = configuration["Jwt:Issuer"] ?? "LoginSystem";
        _expirationDays = configuration.GetValue(
            "Jwt:ExpirationDays", AuthConstants.DefaultExpirationDays);
    }

    /// <summary>
    /// 為指定使用者產生 JWT token。
    /// </summary>
    public string GenerateToken(User user)
    {
        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(_secretKey));
        var credentials = new SigningCredentials(
            key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(JwtRegisteredClaimNames.Email, user.Email),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: _issuer,
            audience: _issuer,
            claims: claims,
            expires: DateTime.UtcNow.AddDays(_expirationDays),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
