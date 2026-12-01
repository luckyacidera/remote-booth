# RemoteBooth

RemoteBooth is a React Native photobooth app for people in different locations. Participants join with a shared code, prepare their own phone cameras, and eventually capture against one server-scheduled timestamp. V1 uses local camera previews only and does not stream remote video.

This repository currently contains the production architecture scaffold and a fixture-driven mobile interface. Real booth networking, realtime synchronization, camera access, uploads, persistence, and collage generation are intentionally deferred to later roadmap phases.

## Architecture

- Mobile: React Native, TypeScript, Expo, and Expo Router
- API: ASP.NET Core
- Application and domain: dependency-light C# class libraries
- Infrastructure: composition seam for later PostgreSQL, object storage, and background work
- Source of truth: REST snapshots and PostgreSQL in the future architecture
- Realtime: SignalR notifications in a later phase
