using RemoteBooth.Domain;

namespace RemoteBooth.Application;

public sealed class ApplicationAssemblyMarker
{
    private ApplicationAssemblyMarker()
    {
    }

    public static Type DomainAssemblyMarkerType => typeof(DomainAssemblyMarker);
}
