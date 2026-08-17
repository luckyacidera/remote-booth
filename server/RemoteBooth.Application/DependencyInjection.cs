using Microsoft.Extensions.DependencyInjection;

namespace RemoteBooth.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddRemoteBoothApplication(this IServiceCollection services)
    {
        ArgumentNullException.ThrowIfNull(services);

        return services;
    }
}

