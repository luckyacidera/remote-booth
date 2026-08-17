using RemoteBooth.Application;
using RemoteBooth.Domain;

namespace RemoteBooth.Tests;

public sealed class ArchitectureBoundaryTests
{
    [Fact]
    public void DomainDoesNotReferenceFrameworkOrOuterProjects()
    {
        var references = ReferencedAssemblyNames(typeof(DomainAssemblyMarker));

        Assert.DoesNotContain(references, name => name.StartsWith("Microsoft.AspNetCore", StringComparison.Ordinal));
        Assert.DoesNotContain(references, name => name.StartsWith("Microsoft.EntityFrameworkCore", StringComparison.Ordinal));
        Assert.DoesNotContain(references, name => name.Contains("SignalR", StringComparison.Ordinal));
        Assert.DoesNotContain("RemoteBooth.Application", references);
        Assert.DoesNotContain("RemoteBooth.Infrastructure", references);
    }

    [Fact]
    public void ApplicationDoesNotReferenceInfrastructure()
    {
        var references = ReferencedAssemblyNames(typeof(ApplicationAssemblyMarker));

        Assert.Contains("RemoteBooth.Domain", references);
        Assert.DoesNotContain("RemoteBooth.Infrastructure", references);
    }

    private static string[] ReferencedAssemblyNames(Type markerType) =>
        markerType.Assembly
            .GetReferencedAssemblies()
            .Select(assembly => assembly.Name)
            .OfType<string>()
            .Order(StringComparer.Ordinal)
            .ToArray();
}
