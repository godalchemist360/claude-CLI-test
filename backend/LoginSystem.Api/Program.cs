using System.Text;
using LoginSystem.Api.Data;
using LoginSystem.Api.Features.Auth;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// === 資料庫設定 ===
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("DefaultConnection")));

// === JWT 認證設定 ===
var jwtSecretKey = builder.Configuration["Jwt:SecretKey"]
    ?? throw new InvalidOperationException(
        "JWT SecretKey 未設定，請檢查 appsettings");
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "LoginSystem";

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtIssuer,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtSecretKey))
        };

        // 從 HttpOnly cookie 讀取 JWT token
        options.Events = new JwtBearerEvents
        {
            OnMessageReceived = context =>
            {
                var token = context.Request.Cookies[AuthConstants.CookieName];
                if (!string.IsNullOrEmpty(token))
                {
                    context.Token = token;
                }
                return Task.CompletedTask;
            }
        };
    });

builder.Services.AddAuthorization();

// === CORS 設定（允許前端跨域攜帶 cookie） ===
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins(
                "http://localhost:3000",
                "http://localhost:3001")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

// === 服務註冊 ===
builder.Services.AddScoped<AuthService>();
builder.Services.AddSingleton<JwtTokenService>();

var app = builder.Build();

// === Middleware 管線 ===
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();

// === 資料庫 Migration 與 Seed Data ===
if (!app.Environment.IsEnvironment("Testing"))
{
    using var scope = app.Services.CreateScope();
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await dbContext.Database.MigrateAsync();
    await SeedData.InitializeAsync(dbContext);
}

// === API 端點 ===
LoginEndpoint.Map(app);
MeEndpoint.Map(app);

app.Run();

// 提供 WebApplicationFactory 存取的進入點
public partial class Program { }
