using Microsoft.Extensions.DependencyInjection;

namespace RemoteBooth.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddRemoteBoothInfrastructure(this IServiceCollection services)
    {
        ArgumentNullException.ThrowIfNull(services);

        return services;
    }
}

