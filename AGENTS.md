# RemoteBooth Repository Guidance

## Source of truth

Read these documents before implementation decisions:

- `docs/PRODUCT.md`
- `docs/ARCHITECTURE.md`
- `docs/UI.md`
- `docs/ROADMAP.md`

If implementation requires an architecture change, document the reason in `docs/ARCHITECTURE.md` before changing the code.

## Current phase boundary

The current implementation is fixture-driven scaffolding only. Do not add booth business behavior, SignalR, real camera access, clock synchronization, persistence, object storage, upload, or collage generation without a later task.

## Dependency direction

- `RemoteBooth.Domain` has no project dependencies.
- `RemoteBooth.Application` may reference Domain only.
- `RemoteBooth.Infrastructure` may reference Application and Domain.
- `RemoteBooth.Api` may reference Application and Infrastructure for composition.
- Application must not reference Infrastructure.

## Mobile conventions

- Keep Expo Router route files thin.
- Keep fixtures centralized and strongly typed.
- Keep screens focused on rendering state and invoking actions.
- Use semantic tokens from `mobile/src/theme`; do not scatter raw color values.
- Use accessible native controls and 44-point minimum touch targets.
- Do not display the visual reference image inside the app.

## Verification

Before handoff, run:

```powershell
dotnet restore server/RemoteBooth.sln
dotnet build server/RemoteBooth.sln --no-restore
dotnet test server/RemoteBooth.sln --no-build
npm --prefix mobile run typecheck
npm --prefix mobile run lint
npx --yes expo-doctor@latest mobile
```

