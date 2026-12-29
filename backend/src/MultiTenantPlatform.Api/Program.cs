using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using MultiTenantPlatform.API.Extensions;
using MultiTenantPlatform.API.Swagger;
using MultiTenantPlatform.Application;
using MultiTenantPlatform.Application.Mapping;
using MultiTenantPlatform.Domain.Constants;
using MultiTenantPlatform.Domain.Repositories;
using MultiTenantPlatform.Domain.UnitOfWork;
using MultiTenantPlatform.Infrastructure;
using MultiTenantPlatform.Infrastructure.Repositories;
using MultiTenantPlatform.Infrastructure.UnitOfWorks;
using Serilog;
using Serilog.Events;
using Serilog.Sinks.MSSqlServer;
using Swashbuckle.AspNetCore.SwaggerGen;
using System.Text;
using System.Text.Json.Serialization;
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

//Handle reference loop
builder.Services.AddControllers(options =>
{
    options.SuppressImplicitRequiredAttributeForNonNullableReferenceTypes = true;
})
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler =
            ReferenceHandler.IgnoreCycles;

        options.JsonSerializerOptions.WriteIndented = true;

        options.JsonSerializerOptions.DefaultIgnoreCondition =
            JsonIgnoreCondition.WhenWritingNull;
    });

builder.Services.AddCors(o =>
   o.AddDefaultPolicy(p =>
       p.AllowAnyOrigin()
           .AllowAnyMethod()
           .AllowAnyHeader()));


builder.Services.AddAutoMapper(cfg => { }, typeof(MapProfile)); builder.Services.RegisterServices();
builder.Services.AddHttpContextAccessor();
builder.Services.AddMemoryCache();
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IReportRepository, ReportRepository>();
builder.Services.AddScoped(typeof(IGenericRepository<>), typeof(Repository<>));
builder.Services.AddScoped<IJobRepository, JobRepository>();
builder.Services.AddScoped<IJobActionRepository, JobActionRepository>();
builder.Services.AddScoped<IMobileRepository, MobileRepository>();
builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddSingleton<IConfiguration>(builder.Configuration);
builder.Services.AddDbContext<AppDbContext>();
builder.Services.AddScoped<IOfflineDiagnosticRepository, OfflineDiagnosticRepository>();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "MultiTenantPlatform.API",
        Version = "v1",
        Contact = new OpenApiContact
        {
            Name = "MultiTenantPlatform",
            Email = "support@multitenantplatform.com"
        },
        Description = "MultiTenantPlatform is a Field Service Software"
    });

    c.CustomSchemaIds(type => type.FullName);
});


builder.Services.AddTransient<IConfigureOptions<SwaggerGenOptions>, ConfigureSwaggerOptions>();


builder.Services.AddAuthentication(x =>
{
    x.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    x.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    x.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateAudience = false,
        ValidateIssuer = false,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration.GetSection("AppSettings:Token").Value!)),
        ValidateLifetime = true,
        ClockSkew = TimeSpan.Zero,
    };
});
var dbConnection = builder.Configuration.GetConnectionString("DefaultConnection");

Log.Logger = new LoggerConfiguration()
    .MinimumLevel.Error()
    .Enrich.FromLogContext()
    .WriteTo.MSSqlServer(
        connectionString: dbConnection,
        sinkOptions: new MSSqlServerSinkOptions
        {
            TableName = "Logs",
            SchemaName = "dbo",
            AutoCreateSqlTable = true
        },
        restrictedToMinimumLevel: LogEventLevel.Error
    )
    .CreateLogger();

builder.Host.UseSerilog();
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy(Policies.AdminOnly, policy =>
        policy.RequireAuthenticatedUser()
              .RequireRole(Roles.Admin));

    options.AddPolicy(Policies.EngineerOnly, policy =>
        policy.RequireAuthenticatedUser()
              .RequireRole(Roles.Engineer));

    options.AddPolicy(Policies.ClientOnly, policy =>
        policy.RequireAuthenticatedUser()
              .RequireRole(Roles.Client));

    options.AddPolicy(Policies.AdminOrEngineer, policy =>
        policy.RequireAuthenticatedUser()
              .RequireRole(Roles.Admin, Roles.Engineer));

    options.AddPolicy(Policies.AdminOrClient, policy =>
        policy.RequireAuthenticatedUser()
              .RequireRole(Roles.Admin, Roles.Client));

    options.AddPolicy(Policies.EngineerOrClient, policy =>
        policy.RequireAuthenticatedUser()
              .RequireRole(Roles.Engineer, Roles.Client));
});

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddHealthChecks();
builder.Services.Configure<ApiBehaviorOptions>(options => { options.SuppressModelStateInvalidFilter = true; });

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint(
            "/swagger/v1/swagger.json",
            "MultiTenantPlatform API v1");

        options.EnablePersistAuthorization();
    });
}

app.UseHttpsRedirection();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.UseCustomException();
app.MapGet("/", () => Results.Ok(new
{
    Application = "MultiTenantPlatform API",
    Version = "1.0.0",
    Status = "Running"
}));
app.MapHealthChecks("/health");
app.Run();
