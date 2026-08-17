using RemoteBooth.Application;
using RemoteBooth.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddRemoteBoothApplication()
    .AddRemoteBoothInfrastructure()
    .AddHealthChecks();

var app = builder.Build();

app.MapGet("/", () => Results.Ok(new
{
    service = "RemoteBooth.Api",
    status = "ready",
}));

app.MapHealthChecks("/health");

app.Run();
