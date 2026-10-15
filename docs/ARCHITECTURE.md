# RemoteBooth Architecture

Status: proposed greenfield architecture

## Implementation alignment

The initial scaffold uses `server/` instead of the earlier `backend/` folder name and one `RemoteBooth.Tests` project instead of four empty test assemblies. This is required by the approved implementation task. It keeps the same four production projects and dependency direction. The test project can be split by test type later when real domain, persistence, and API integration suites justify separate assemblies.

## Context and constraints

The repository was empty when this architecture was established. RemoteBooth is a native mobile client plus an ASP.NET Core backend. It coordinates short-lived guest sessions, real-time presence, future-timestamp camera capture, direct object-storage uploads, and asynchronous collage rendering.

The architecture optimizes first for the two-phone real-time milestone. Upload and collage seams are defined now so that they can be added without replacing the booth, identity, or capture model.

## System overview

```text
React Native / Expo clients
  |  HTTPS REST: commands, queries, time probes, signed URL requests
  |  SignalR: lightweight event notifications
  v
RemoteBooth.Api
  |  application use cases and authorization
  v
RemoteBooth.Application <-> RemoteBooth.Domain
  |
  v
RemoteBooth.Infrastructure
  |-- PostgreSQL via EF Core
  |-- S3-compatible object storage
  |-- transactional outbox dispatcher
  `-- durable collage job worker
```

REST returns authoritative snapshots and command results. SignalR tells a client when to refresh or apply a compact versioned event. Image bytes never pass through SignalR or the application API during normal upload.

## Final repository structure

```text
RemoteBooth/
|-- README.md
|-- .editorconfig
|-- .gitignore
|-- .env.example
|-- docs/
|   |-- PRODUCT.md
|   |-- ARCHITECTURE.md
|   |-- UI.md
|   `-- ROADMAP.md
|-- mobile/
|   |-- app.json
|   |-- package.json
|   |-- tsconfig.json
|   |-- eslint.config.js
|   |-- app/
|   |   |-- _layout.tsx
|   |   |-- index.tsx
|   |   |-- create.tsx
|   |   |-- join.tsx
|   |   |-- gallery/
|   |   |   |-- index.tsx
|   |   |   `-- [captureId].tsx
|   |   `-- booth/[code]/
|   |       |-- _layout.tsx
|   |       |-- lobby.tsx
|   |       |-- camera.tsx
|   |       |-- countdown.tsx
|   |       |-- review.tsx
|   |       |-- waiting.tsx
|   |       `-- result.tsx
|   |-- src/
|   |   |-- components/
|   |   |-- features/
|   |   |   |-- booth/
|   |   |   |-- camera/
|   |   |   |-- capture/
|   |   |   `-- gallery/
|   |   |-- services/
|   |   |   |-- api/
|   |   |   |-- realtime/
|   |   |   |-- storage/
|   |   |   `-- telemetry/
|   |   |-- hooks/
|   |   |-- store/
|   |   |-- theme/
|   |   |-- utils/
|   |   `-- test/
|   |-- assets/
|   `-- e2e/
|-- server/
|   |-- RemoteBooth.sln
|   |-- Directory.Build.props
|   |-- Directory.Packages.props
|   |-- RemoteBooth.Domain/
|   |-- RemoteBooth.Application/
|   |-- RemoteBooth.Infrastructure/
|   |-- RemoteBooth.Api/
|   `-- RemoteBooth.Tests/
|-- deploy/
|   |-- docker-compose.dev.yml
|   |-- api.Dockerfile
|   |-- worker.Dockerfile
|   `-- migrations/
`-- scripts/
    |-- verify.ps1
    `-- dev.ps1
```

Expo Router route files stay thin. Feature code owns rendering, hooks, and behavior. The backend solution contains only four production projects. A separate worker executable is unnecessary at first: the API host can run background services behind clear interfaces. Deployment can split those services into a worker host when scale or availability requires it.

## Mobile architecture

### Responsibilities

| Concern | Owner | Notes |
| --- | --- | --- |
| Navigation | Expo Router | Route files compose feature screens and guards |
| Server state | TanStack Query | Booth snapshots, participants, captures, collage records |
| Local session identity | Small Zustand store plus secure storage | Current booth code, participant ID, opaque credential; no server collections |
| Local UI state | Component state or focused reducers | Forms, disclosure state, local progress presentation |
| Camera state | `features/camera` controller and reducer | Permission, facing, flash, initialized, ready, capture lifecycle |
| Realtime state | `services/realtime` plus a connection hook | Transport status, subscriptions, reconnect, event deduplication |
| Clock state | `features/capture/timeSync` | Samples, offset, uncertainty, monotonic anchor |
| Upload state | Per-photo upload task | Cancellation, retry, bytes sent, completion notification |

TanStack Query is the authoritative client cache for server records. SignalR event handlers invalidate or patch specific queries. Zustand must not become a second database and must never hold photo blobs or the full participant roster.

### Mobile service boundaries

- `ApiClient`: typed JSON transport, Problem Details parsing, request IDs, participant bearer credential
- `BoothService`: create, join, snapshot, readiness, close, capture scheduling
- `CaptureService`: capture snapshot, photo upload authorization and completion
- `RealtimeClient`: one SignalR connection, booth group join, typed event dispatch, reconnect hooks
- `TimeSyncService`: collects clock samples and exposes estimated server time and uncertainty
- `ParticipantSessionStore`: encrypted persistence and booth-scoped credential lookup
- `PhotoUploadTask`: signed PUT upload, progress, cancellation, retry, idempotent completion
- `GalleryRepository`: local gallery metadata, completed collage file, and thumbnail cache, with remote refresh

### Camera lifecycle

- Request permission only when a camera-dependent route is entered or after a clear user action
- Keep the camera component isolated so participant and countdown state changes do not remount its preview
- Prewarm the camera before a participant can become ready
- Use refs for the camera instance and scheduled capture guard
- Clear effective readiness when the app backgrounds, camera unmounts, or permission changes
- Revalidate the current capture snapshot after foregrounding
- Cancel scheduled local work when leaving the active capture, except when the route transition is the controlled camera-to-countdown transition
- Store captured files in app cache until upload succeeds or the session is abandoned

### Navigation guards

Booth routes require a valid booth-scoped participant session. Deep links without a credential go to Join Booth with the code prefilled. Route guards fetch the authoritative booth and active capture before deciding whether to show lobby, camera, countdown, waiting, or result. The navigation stack must not let a stale local route override a server capture already in progress.

## Backend boundaries

### Domain

Contains entities, value objects, state transitions, and business invariants. It has no EF Core, HTTP, SignalR, storage SDK, or background-worker references.

### Application

Contains use cases, request validation, authorization policies expressed against domain data, repository and service interfaces, DTO mapping, and transaction boundaries. Commands return explicit results and are idempotent where clients can retry.

### Infrastructure

Contains EF Core mappings and migrations, PostgreSQL repositories, secure token hashing, S3-compatible storage, outbox persistence and dispatch, collage rendering implementation, and system clock/random implementations.

### API

Contains HTTP endpoints, SignalR hub, participant-credential authentication handler, Problem Details mapping, rate limits, request correlation, health checks, dependency injection, and host configuration. Endpoint handlers delegate immediately to application use cases.

## Domain model

All timestamps are UTC instants. PostgreSQL stores them as `timestamptz`. Public identifiers are UUIDs except the booth code.

### Booth aggregate

```text
Booth
  Id: BoothId
  Code: BoothCode
  Name: BoothName
  Theme: BoothTheme
  FrameTheme: FrameThemeKey
  HostParticipantId: ParticipantId
  Status: BoothStatus
  MaxParticipants: int
  CreatedAt: Instant
  ExpiresAt: Instant
  ClosedAt: Instant?
  Revision: long
```

The aggregate enforces code validity, capacity, expiry, one host, valid status transitions, and one active capture. `Revision` increments for client-visible state changes and supports ordered event reconciliation.

### Participant

```text
Participant
  Id: ParticipantId
  BoothId: BoothId
  DisplayName: DisplayName
  Role: Host | Guest
  Readiness: NotReady | Ready
  TimeSyncUncertaintyMs: int?
  TimeSyncMeasuredAt: Instant?
  JoinedAt: Instant
  LastSeenAt: Instant
  DisconnectedAt: Instant?
  Revision: long
```

Connection status is derived from connection records and heartbeat timestamps. `IsHost` is not accepted from clients. Readiness is persisted because it affects authorization to schedule a capture. The timing fields are bounded client telemetry used to choose a safe lead time and explain why a participant cannot become ready. They do not prove that a camera will fire on time.

### ParticipantSession

```text
ParticipantSession
  Id: ParticipantSessionId
  ParticipantId: ParticipantId
  TokenHash: bytes
  CreatedAt: Instant
  ExpiresAt: Instant
  LastUsedAt: Instant
  RevokedAt: Instant?
```

This addition separates guest authentication material from the participant entity. The API returns a cryptographically random opaque token once, stores only its keyed hash, and expects it as a bearer credential. This supports revocation and future account linking without redesigning booth membership.

### CaptureSession

```text
CaptureSession
  Id: CaptureSessionId
  BoothId: BoothId
  Status: CaptureStatus
  ExpectedShotCount: int
  SchedulingUncertaintyMs: int?
  CreatedAt: Instant
  GenerationAttemptCount: int
  FailureCode: string?
  Revision: long
```

The capture session owns the fixed shot plan. Two-person booths have two ordered shots; three- and four-person booths have one. `SchedulingUncertaintyMs` can record server-side dispatch conditions but is not a synchronization guarantee.

### CaptureShot

```text
CaptureShot
  Id: CaptureShotId
  CaptureSessionId: CaptureSessionId
  SequenceNumber: int
  Status: CaptureShotStatus
  ScheduledCaptureAt: Instant?
  CreatedAt: Instant
  Revision: long
```

Each shot receives its own authoritative scheduled timestamp. The next shot is scheduled only after the prior round reaches the accepted-photo state for the frozen participant set. This avoids treating two-person mode as a latency-sensitive local burst and keeps retakes scoped to one participant and one round.

### Photo

```text
Photo
  Id: PhotoId
  CaptureSessionId: CaptureSessionId
  CaptureShotId: CaptureShotId
  ParticipantId: ParticipantId
  StorageKey: StorageKey?
  RequestedCaptureAt: Instant
  ActualCaptureAt: Instant?
  SynchronizationErrorMs: int?
  Width: int?
  Height: int?
  ContentType: string?
  ByteLength: long?
  UploadedAt: Instant?
  Status: PhotoStatus
  Version: int
```

A placeholder Photo is created for every expected participant and capture shot when the capture plan is created. This freezes the expected set and shot count without making the mobile client authoritative. `ActualCaptureAt` and synchronization error are client telemetry. They are validated for plausible bounds but never grant authority.

Persisted photo states are `AwaitingUpload`, `UploadAuthorized`, `Uploaded`, `Verified`, `Failed`, and `Superseded`. Preparing, byte transfer, cancellation, and retry progress are local task states until the API observes a durable transition.

### Collage

```text
Collage
  Id: CollageId
  CaptureSessionId: CaptureSessionId
  TemplateKey: string
  StorageKey: StorageKey?
  Width: int?
  Height: int?
  CreatedAt: Instant
  Status: CollageStatus
  FailureCode: string?
```

There is at most one active collage per capture session. Storage metadata is empty while generation is pending or failed. The unique constraint on `CaptureSessionId` makes generation idempotent.

### Supporting persistence records

- `OutboxMessage`: durable versioned domain notification awaiting SignalR delivery
- `BackgroundJob`: durable collage job with attempts, lease, next-attempt time, and failure details
- `IdempotencyRecord`: participant-scoped command key, request fingerprint, resource result, and expiry

These are infrastructure records, not domain entities.

## Database rules

- Unique index on normalized `Booth.Code`
- Unique index on `ParticipantSession.TokenHash`
- Unique index on `(CaptureShotId, ParticipantId, Version)` for photo versions
- Partial unique index allowing one non-terminal capture per booth
- Unique index on `Collage.CaptureSessionId`
- Optimistic concurrency on aggregate revisions
- Check constraints for positive dimensions, byte counts, and participant capacity
- Migrations live in Infrastructure and are applied as a deployment step, not silently on every production startup

## Guest identity and authorization

1. Create or join generates 32 random bytes using the platform cryptographic random source.
2. The raw value is base64url encoded and returned once over TLS.
3. The server stores a keyed hash, not the raw credential.
4. The mobile app stores it with platform secure storage and sends `Authorization: Bearer <credential>`.
5. Authentication resolves participant, booth, token expiry, and revocation.
6. Application authorization checks membership, role, ownership, booth state, and capture state for every command.

Signed upload URLs are separate short-lived capabilities. They identify an exact server-generated object key, content type, size range where supported, and expiration. They are never logged.

## REST contracts

API prefix: `/api`. JSON uses camelCase and ISO 8601 UTC timestamps. Commands that can be retried accept `Idempotency-Key`. Errors use `application/problem+json` with stable `type`, `title`, `status`, `code`, `traceId`, and field `errors` when relevant.

### Time

#### `GET /api/time`

Unauthenticated, tightly rate limited.

```json
{
  "serverTimeUtc": "2026-08-17T15:20:31.425Z"
}
```

The timestamp is taken as late as practical when writing the response.

### Create booth

#### `POST /api/booths`

```json
{
  "name": "Besties Night",
  "displayName": "Lucky",
  "theme": "Classic",
  "frameTheme": "Instagram",
  "maxParticipants": 2
}
```

Returns `201 Created` only after commit:

```json
{
  "booth": {
    "id": "uuid",
    "code": "7K2M9Q",
    "name": "Besties Night",
    "theme": "Classic",
    "frameTheme": "Instagram",
    "maxParticipants": 2,
    "status": "Open",
    "expiresAt": "2026-08-18T15:20:31Z",
    "revision": 1
  },
  "participant": {
    "id": "uuid",
    "displayName": "Lucky",
    "role": "Host",
    "readiness": "NotReady"
  },
  "participantToken": "returned-once-opaque-value"
}
```

### Join booth

#### `POST /api/booths/{code}/participants`

```json
{
  "displayName": "Ana"
}
```

Returns `201 Created` with participant, participant token, and current booth snapshot. Stable failures include `booth_not_found`, `booth_expired`, `booth_closed`, `booth_full`, and `rate_limited`.

### Booth queries

- `GET /api/booths/{code}`: booth summary, active capture summary, connection state for requester
- `GET /api/booths/{code}/participants`: ordered participant list with role, readiness, upload status for the active capture, and connection status
- `GET /api/booths/{code}/snapshot`: one reconciliation payload containing booth, participants, active capture, and revision

All booth queries except a minimal joinability check require a valid participant credential for that booth.

### Participant readiness

#### `PUT /api/booths/{code}/participants/me/readiness`

```json
{
  "isReady": true,
  "cameraFacing": "Front",
  "cameraInitialized": true,
  "timeSyncUncertaintyMs": 84
}
```

The camera fields are diagnostics, not trusted proof. Returns the updated participant and booth revision. The command is naturally idempotent.

### Schedule capture

#### `POST /api/booths/{code}/captures`

Host only. Requires `Idempotency-Key`.

The request has no required JSON body. The server reads the latest persisted timing health for every ready participant.

Returns `201 Created` or the prior result for the same key:

```json
{
  "captureId": "uuid",
  "status": "Scheduled",
  "shotId": "uuid",
  "shotNumber": 1,
  "shotCount": 2,
  "captureAtUtc": "2026-08-17T15:22:04.000Z",
  "expectedParticipantIds": ["uuid", "uuid"],
  "boothRevision": 9
}
```

Stable failures include `host_required`, `participants_not_ready`, `capture_already_active`, `booth_expired`, and `time_sync_too_uncertain` if the configured policy chooses to enforce it.

### Capture queries

- `GET /api/captures/{captureId}`: status, capture timestamp, expected photo slots, upload progress, revision
- `GET /api/captures/{captureId}/collage`: `202 Accepted` while pending, result metadata when ready, Problem Details on terminal failure

### Signed photo upload

#### `POST /api/captures/{captureId}/photos/upload-url`

Requires `Idempotency-Key` and participant ownership of an expected photo slot.

```json
{
  "contentType": "image/jpeg",
  "byteLength": 2841932,
  "width": 3024,
  "height": 4032,
  "version": 1
}
```

```json
{
  "photoId": "uuid",
  "uploadUrl": "short-lived-signed-url",
  "method": "PUT",
  "requiredHeaders": {
    "content-type": "image/jpeg"
  },
  "expiresAt": "2026-08-17T15:32:04Z"
}
```

The object key is never accepted from the client.

#### `POST /api/captures/{captureId}/photos/complete`

Requires `Idempotency-Key`.

```json
{
  "photoId": "uuid",
  "version": 1,
  "actualCaptureAtUtc": "2026-08-17T15:22:04.071Z",
  "estimatedSynchronizationErrorMs": 71,
  "uploadChecksum": "provider-supported-checksum"
}
```

The server checks object metadata and current ownership before marking the upload verified. It returns capture-level received and expected counts.

### Booth close

#### `POST /api/booths/{code}/close`

Host only and idempotent. A DELETE route is avoided because closure is a domain transition, not immediate data deletion.

## SignalR contract

Hub path: `/hubs/booth`

The client authenticates during connection, then invokes `JoinBooth(code)`. The hub verifies membership before adding the connection to the internal booth-ID group. Booth codes are not used directly as an authorization decision.

### Event envelope

```json
{
  "eventId": "uuid",
  "eventType": "ParticipantJoined",
  "boothId": "uuid",
  "boothRevision": 7,
  "occurredAtUtc": "2026-08-17T15:21:01.342Z",
  "payload": {}
}
```

Every event has a globally unique ID and monotonic booth revision. Clients ignore a known event ID and any revision older than their snapshot. A revision gap triggers `GET /api/booths/{code}/snapshot` rather than guessing missing state.

### Server-to-client events

| Event | Essential payload |
| --- | --- |
| `ParticipantJoined` | participant summary |
| `ParticipantLeft` | participant ID, effective disconnect time |
| `ParticipantReadyChanged` | participant ID, readiness |
| `BoothStateChanged` | booth status, active capture ID if any |
| `CaptureScheduled` | capture ID, shot ID, shot number, shot count, capture timestamp, expected participant IDs |
| `PhotoUploadCompleted` | capture ID, participant ID, received count, expected count |
| `CollageGenerationStarted` | capture ID |
| `CollageReady` | capture ID, collage ID, result metadata without a long-lived public object URL |
| `BoothClosed` | reason, closed time |

### Client-to-server hub methods

- `JoinBooth(code)`: subscribes this authenticated connection
- `LeaveBooth(code)`: removes the connection when navigation intentionally exits
- `Heartbeat(code, clientState)`: updates last-seen and foreground hints at a configured interval

Business commands such as readiness and capture scheduling use REST so retries, validation failures, idempotency, and audit behavior are explicit. The hub is not a parallel command API.

### Delivery behavior

Live SignalR delivery is opportunistic from the client's perspective: a client may observe zero, one, or repeated deliveries around disconnects and retries. Duplicate delivery is harmless. Events are persisted to an outbox in the same database transaction as state changes, and a dispatcher makes at-least-once publication attempts to the hub. On reconnect, a client fetches a snapshot before treating the stream as current.

## Synchronization strategy

### Clock sampling

The client takes a configurable burst of seven time samples when it connects, after foregrounding, and before becoming ready if the last sample set is stale.

For one sample:

1. Record monotonic client time `c0`.
2. Request `GET /api/time`.
3. The server returns UTC time `s` captured near response serialization.
4. Record monotonic client time `c1`.
5. Round-trip time is `rtt = c1 - c0`.
6. Estimated server time at receipt is `s + rtt / 2`.
7. Calculate `offset = estimatedServerTimeAtReceipt - c1`, where the monotonic clock and UTC are both represented in milliseconds for this calculation.

Keep the three samples with the lowest round-trip times and select their median offset. The current anchor is then `(monotonicNow + medianOffset, monotonicNow)`. This reduces the effect of queued or asymmetric requests without pretending the path is symmetric. Track uncertainty as at least half the selected RTT plus observed sample spread.

### Countdown

Given an anchor `(anchorServerUtc, anchorMonotonic)`:

```text
estimatedServerNow = anchorServerUtc + (monotonicNow - anchorMonotonic)
remaining = scheduledCaptureAtUtc - estimatedServerNow
```

The UI derives its displayed number from `remaining` on every render tick. It never stores `3`, then decrements to `2`, then `1` as independent state. Capture is armed once per capture ID and executes when remaining crosses zero.

Wall-clock changes after synchronization do not affect the monotonic calculation. The client periodically refreshes its anchor outside the critical final countdown. It does not jump to a new offset during the final capture window unless the current estimate is invalid.

### Scheduling policy

- Default server lead time: four seconds, centralized configuration
- Server may extend lead time when participant uncertainty exceeds the normal budget
- Camera is initialized before a participant can be ready
- The server transaction creates the capture and expected photo slots before broadcasting
- A client stores a capture-ID guard before arming native capture
- A late event within a configured tolerance triggers immediate capture and records positive error
- An event outside tolerance reports a missed capture and reconciles with the server
- Requested and actual timestamps plus synchronization error are retained for field tuning

The target is perceptual alignment across normal consumer networks. Network asymmetry, OS scheduling, camera shutter latency, device load, and app suspension remain irreducible sources of error.

## Upload and storage architecture

`IObjectStorage` exposes only application needs: create constrained upload authorization, inspect an expected object, open an object for worker reads, write a generated collage, and create short-lived download authorization.

Storage keys are server generated and non-guessable, for example:

```text
booths/{boothId}/captures/{captureId}/participants/{participantId}/photo-v{version}.jpg
booths/{boothId}/captures/{captureId}/collage/{collageId}.jpg
```

Upload completion is idempotent. Provider checksums are used when available. The server validates media type by signature, dimensions, configured byte limits, and successful image decoding before collage use. Antivirus or moderation hooks can be added behind validation interfaces if deployment policy requires them.

## Collage generation

`ICollageTemplate` defines supported participant count, capture-shot count, frame theme, output geometry, photo slots, crop behavior, and metadata regions. `ICollageRenderer` receives normalized source images plus a template and returns an encoded JPEG stream. A two-person result normally renders four slots, one accepted photo per person from each of two rounds.

When all expected photos are verified:

1. The transaction moves capture state to Generating, inserts a unique collage job, and emits `CollageGenerationStarted`.
2. A background worker leases the job from PostgreSQL.
3. It downloads private sources, applies EXIF orientation, converts color space, normalizes resolution, and uses focal-safe center cropping.
4. It renders the selected one-to-four-person template and booth metadata.
5. It writes a high-quality JPEG through `IObjectStorage`.
6. It commits Collage and Completed state, then emits `CollageReady` through the outbox.

Jobs use bounded exponential backoff and a terminal failed state. A unique job key and unique collage constraint prevent duplicate output. PostgreSQL can serve as the durable queue initially; a dedicated broker can replace the job repository later without changing application use cases.

## Resilience and consistency

- Optimistic concurrency handles simultaneous readiness and connection updates
- Idempotency keys cover create capture, upload authorization, upload completion, and other retry-prone commands
- Snapshot plus revision closes gaps after reconnect or app suspension
- The app refetches before applying a late route transition
- Heartbeats and disconnect grace separate a dropped socket from a participant leaving
- Background and foreground transitions clear local assumptions and reconcile persisted state
- Outbox delivery prevents committed changes from being lost between PostgreSQL and SignalR
- Health checks separately report process liveness, database readiness, and storage readiness

## Security and privacy

- TLS is required outside local development
- No secrets, raw tokens, signed URLs, or photo data in logs
- Public create, join, and time endpoints have partitioned rate limits
- Display names and booth names are normalized, length bounded, and rendered as text
- Participant tokens are booth scoped, expiring, revocable, and stored securely on device
- Host-only and ownership policies run server side on every operation
- Upload authorization restricts key, method, expiry, type, and size where provider capability permits
- Source media remains private; result access requires booth membership or a deliberately short-lived share capability
- Data retention and user deletion policy must be configured before production launch
- Structured audit events cover booth creation, join, capture schedule, upload verification, collage completion, and closure without storing image contents

## Observability

- Correlation ID flows from mobile request to API log, database command scope, outbox event, and background job
- Metrics include join failures by reason, active SignalR connections, reconnects, event lag, clock RTT and uncertainty distributions, scheduled-to-actual capture error, upload completion, and collage job duration
- Traces cover REST commands and background jobs
- Client telemetry is sampled and privacy filtered
- Alerts focus on user-visible failure: elevated join errors, SignalR reconnect storms, upload verification failures, job backlog, and collage terminal failures

## Testing strategy

### Domain and application tests

- Booth code format and collision retry
- Booth expiry and capacity
- Host derivation and host-only commands
- Join and reconnect identity behavior
- Ready-state rules
- One active capture and frozen expected set
- Duplicate idempotency keys and request fingerprint mismatch
- Photo ownership and version replacement
- Collage enqueue exactly once

### Integration tests

- PostgreSQL unique and partial-index behavior
- API authentication and Problem Details contracts
- SignalR group authorization and versioned event envelope
- Outbox commit and retry
- S3-compatible signed upload and object verification against a development provider
- Background job lease and retry

### Mobile tests

- Clock sample filtering and uncertainty calculation
- Countdown derived from scheduled time
- Duplicate and late CaptureScheduled events
- Query reconciliation after revision gaps
- Camera reducer transitions and background behavior
- Upload retry, cancellation, and idempotent completion

### Physical-device tests

Automated tests cannot validate camera timing. A repeatable two-phone protocol records device model, OS, network type, sample RTT, uncertainty, requested time, actual time, and observed difference over repeated captures. Test Wi-Fi, mixed Wi-Fi/cellular, background recovery, and deliberate packet delay before expanding scope.

## Architecture decisions and reasons

| Decision | Reason |
| --- | --- |
| Opaque guest credential with stored hash | Revocable guest auth now, account linking later, no trusted client role flags |
| REST commands plus SignalR notifications | Clear idempotency and validation while retaining real-time UX |
| Versioned snapshots and events | Reconnect and duplicate delivery become deterministic |
| Photo placeholders created at schedule time | Freezes expected participants and ownership with one simple model |
| Ordered capture shots inside a session | Supports the fixed two-person, two-round experience without modeling it as an unreliable local burst |
| Monotonic clock anchored to sampled server UTC | Countdown survives wall-clock changes and is based on one scheduled instant |
| Direct object upload | Large binaries bypass API and SignalR |
| PostgreSQL outbox and job table initially | Durable behavior without adding a broker before the workload requires it |
| System font and native components on mobile | Best iOS feel, accessibility, rendering performance, and Android fallback |

## Open deployment choices

These choices are intentionally deferred until deployment preparation because they depend on the target environment, not the domain:

- Managed PostgreSQL provider
- Cloudflare R2 or Amazon S3 production storage
- API hosting platform and SignalR scale-out strategy
- Data region and media retention period
- Error monitoring and product analytics vendors
- Whether background workers share the API process or deploy separately

No implementation should couple domain or application code to any of these choices.
