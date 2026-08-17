# RemoteBooth

RemoteBooth is an iOS-first React Native photobooth app for people in different locations. Participants join with a shared code, prepare their own phone cameras, and eventually capture against one server-scheduled timestamp. V1 uses local camera previews only and does not stream remote video.

This repository currently contains the production architecture scaffold and a fixture-driven mobile interface. Real booth networking, realtime synchronization, camera access, uploads, persistence, and collage generation are intentionally deferred to later roadmap phases.

## Architecture

- Mobile: React Native, TypeScript, Expo, and Expo Router
- API: ASP.NET Core
- Application and domain: dependency-light C# class libraries
- Infrastructure: composition seam for later PostgreSQL, object storage, and background work
- Source of truth: REST snapshots and PostgreSQL in the future architecture
- Realtime: SignalR notifications in a later phase

The approved product and technical decisions live in [docs/PRODUCT.md](docs/PRODUCT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/UI.md](docs/UI.md), and [docs/ROADMAP.md](docs/ROADMAP.md).

## Repository structure

```text
PHOTOBOOTH/
|-- mobile/                    Expo Router application
|-- server/                    ASP.NET Core solution and projects
|-- docs/                      Product, architecture, UI, and roadmap
|-- .env.example              Non-secret configuration template
|-- .gitignore
|-- .editorconfig
|-- AGENTS.md                  Repository implementation guidance
`-- README.md
```

## Prerequisites

- Git
- Node.js 20 or newer and npm
- A supported .NET SDK listed by `dotnet --list-sdks`
- Expo Go or a development build on a physical iPhone for visual review
- Xcode on macOS for an iOS simulator, or Android Studio for an Android emulator

The initial scaffold targets the installed .NET 10 SDK. The Expo SDK and React Native versions are pinned in `mobile/package.json`.

## Mobile development

```powershell
npm --prefix mobile install
npm --prefix mobile run start
npm --prefix mobile run ios
npm --prefix mobile run android
npm --prefix mobile run typecheck
npm --prefix mobile run lint
```

The current screens use typed fixtures. They do not contact the backend or request camera permission.

## Backend development

```powershell
dotnet restore server/RemoteBooth.sln
dotnet build server/RemoteBooth.sln --no-restore
dotnet test server/RemoteBooth.sln --no-build
dotnet run --project server/RemoteBooth.Api
```

When running, the scaffold exposes `GET /health`. No product endpoints exist yet.

## Current implementation status

- Repository and Clean Architecture solution scaffolded
- Backend health endpoint and dependency-injection composition seams
- Centralized mobile design tokens and accessible UI primitives
- Expo Router navigation for Welcome, Create, Join, Lobby, Camera, and Countdown
- Strongly typed booth, participant, theme, lobby, and countdown fixtures
- No backend business features, SignalR, real camera, persistence, upload, storage, or collage implementation

See `docs/ROADMAP.md` for the next phases and their verification gates.
