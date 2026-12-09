using Enginex.Models;
var builder = WebApplication.CreateBuilder(args);
if (int.TryParse(Environment.GetEnvironmentVariable("PORT"), out var port) && port is > 0 and <= 65535)
    builder.WebHost.UseUrls($"http://0.0.0.0:{port}");
builder.Services.AddRazorPages();
builder.Services.AddSingleton(new ConferenceContent(builder.Environment.ContentRootPath));
builder.Services.Configure<ConferenceOptions>(builder.Configuration.GetSection("Conference"));
var app = builder.Build();
app.UseStaticFiles();
app.UseRouting();
app.MapRazorPages();
app.MapGet("/health", () => Results.Ok("OK"));
app.Run();
