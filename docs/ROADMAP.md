# RemoteBooth Implementation Roadmap

Status: proposed execution plan

## Baseline

The workspace began empty and was not a Git repository. The first implementation action should initialize version control and scaffold only the agreed monorepo boundaries. Each phase below has a narrow outcome and an explicit quality gate. Do not combine phases merely to create visible volume.

## Delivery strategy

There are two product milestones:

### Realtime capture milestone

Two physical phones can create and join one booth, see the same lobby, become ready, receive one scheduled timestamp, render synchronized countdowns, and capture locally once.

This milestone comprises phases 1 through 10. It proves the highest-risk behavior before storage and collage work.

### Complete V1 milestone

The realtime milestone adds direct uploads, asynchronous collage generation, result sharing, gallery history, hardening, and deployment preparation.

This milestone comprises phases 11 through 16.

## Phase plan

### Architecture and project setup

Deliverables:

- Initialize Git with a RemoteBooth root commit after user review
- Add root editor, ignore, environment example, and verification scripts
- Scaffold Expo Router TypeScript app in `mobile`
- Scaffold the four backend projects and four test projects
- Add project references that enforce Clean Architecture dependency direction
- Add local PostgreSQL and S3-compatible development services
- Add CI jobs for mobile lint/typecheck/test and backend build/test
- Record supported local tool versions in README without committing machine-specific paths

Gate:

- Fresh clone setup is documented
- Mobile starts on iOS simulator and Android emulator
- Backend health endpoint starts against local dependencies
- Strict TypeScript passes
- Backend builds with nullable reference types and warnings reviewed
- Empty baseline tests pass

### Design system and UI

Deliverables:

- Implement semantic tokens from `docs/UI.md`
- Implement buttons, input, header, avatars, participant row, status badge, code card, theme card, photo card, and state components
- Build real component previews or a development-only component gallery
- Create Welcome, Create, Join, Lobby, Camera shell, Countdown shell, Review, Waiting, Result, and Gallery visual states with typed fixture data
- Add safe-area, keyboard, compact-phone, and tablet behavior

Gate:

- Screens match the reference direction without embedding the screenshot
- Light and media-dark surfaces have no transition flash
- Tap targets, labels, contrast, reduced motion, loading, empty, and error states are reviewed
- Lint, typecheck, and focused component tests pass
- Visual review runs on one compact iPhone size, one large iPhone size, and one Android size

### Navigation

Deliverables:

- Implement Expo Router route groups and booth route guards
- Define authenticated guest-session restoration and deep-link behavior
- Add server-state-driven redirects for active capture and completed result
- Ensure back behavior cannot escape into stale capture state

Gate:

- Create and Join routes reach the correct fixture lobby
- Deep-linked code prefill works without granting membership
- Process restart restores a valid participant session
- Expired or revoked sessions return to a safe join flow

### Backend domain and database

Deliverables:

- Implement value objects, entities, status transitions, and domain rules
- Implement ordered capture-shot rules: two rounds for two participants and one round for three or four participants
- Add EF Core mappings, PostgreSQL constraints, migrations, and repositories
- Add participant sessions, keyed token hashing, outbox, idempotency, and aggregate revisions
- Add centralized Problem Details, request correlation, and structured logging

Gate:

- Domain tests cover state transitions and authorization-relevant invariants
- Domain tests cover frozen shot count and one photo slot per participant per shot
- Integration tests exercise unique code collision, capacity, expiry, and concurrency
- Migrations apply to a clean database and upgrade the prior development schema
- Domain project has no infrastructure references

### Create and join booth

Deliverables:

- Implement create, join, booth snapshot, and participant query endpoints
- Generate secure six-character codes with collision retry
- Generate and securely store opaque guest credentials
- Connect mobile Create and Join forms to real endpoints
- Persist credentials in platform secure storage
- Add public endpoint rate limits and stable errors

Gate:

- Code is never shown before a committed create response
- Input normalization and errors work on both platforms
- Host authority is derived only on the server
- Duplicate retry behavior is deterministic
- API and mobile tests pass

### SignalR lobby

Deliverables:

- Add authenticated BoothHub and booth-ID groups
- Add versioned event envelope and transactional outbox dispatcher
- Add mobile realtime connection service and query reconciliation
- Show live participant join, disconnect, reconnect, and connection banner
- Add heartbeat and disconnect-grace behavior

Gate:

- Two physical phones see membership changes without manual refresh
- Duplicate events do not create duplicate rows
- Revision gap causes one authoritative snapshot refresh
- Temporary network loss reconnects to the same participant identity
- Full photo data and signed URLs never enter hub messages

### Ready-state synchronization

Deliverables:

- Implement readiness command and event
- Bind readiness to camera initialization, foreground state, and explicit user confirmation
- Implement host Start Photo eligibility and specific disabled reasons
- Clear effective readiness on camera loss or background according to product rules

Gate:

- Both phones converge on readiness state after concurrent changes
- Non-host cannot start
- Host cannot start while an active participant is not ready
- Reconnect and background behavior are visible and recoverable

### Camera

Deliverables:

- Add Expo Camera permission, preview, front/rear switch, supported flash behavior, and local capture
- Isolate camera preview from participant-list rerenders
- Add permission denied, open settings, lifecycle, and navigation-away handling
- Add local captured-file management in cache

Gate:

- Front and rear capture work on both physical phones
- Permission change does not strand the route
- Background and foreground do not leave a false ready state
- Remote previews are never requested or rendered
- Repeated mount/unmount does not leak or crash the camera

### Scheduled countdown

Deliverables:

- Implement `/api/time`
- Implement seven-sample low-RTT clock estimation with uncertainty
- Implement monotonic server-time anchor and stale-sample policy
- Drive countdown display directly from scheduled timestamp
- Add reduced-motion and screen-reader behavior

Gate:

- Unit tests cover offset math, RTT filtering, countdown boundaries, stale anchors, and wall-clock changes
- Countdown never depends on an independent decrementing integer
- Network-delay simulation produces bounded, recorded uncertainty

### Synchronized capture

Deliverables:

- Implement host capture scheduling with a configurable lead time and idempotency key
- Freeze expected participants and create photo placeholders transactionally
- Broadcast CaptureScheduled through the outbox
- Arm one local camera capture per capture ID
- Record requested time, actual time, estimated error, duplicate events, and late-event result
- Add missed-capture reconciliation and retry UX

Gate:

- Two physical phones complete at least 20 repeated captures without duplicate local capture
- Timing telemetry is available for every successful capture
- Mixed Wi-Fi/cellular and injected-latency tests are documented
- Background, disconnect, duplicate, and late-event cases recover visibly
- Realtime capture milestone is demonstrated end to end

### Photo upload

Deliverables:

- Add S3-compatible storage interface and development provider
- Implement signed upload authorization and server-generated keys
- Implement direct upload with progress, cancellation, retry, and idempotent complete notification
- Verify object metadata, image signature, dimensions, and ownership
- Broadcast lightweight upload completion and show participant progress

Gate:

- API and SignalR never proxy photo bodies
- Retry does not create an unauthorized or duplicate active photo
- Expired URLs, cancellation, loss of connectivity, and verification failure are recoverable
- Large and invalid files are rejected with useful errors

### Collage generation

Deliverables:

- Implement durable collage job leasing and retry
- Implement one-to-four-person template abstraction
- Apply orientation, normalization, crop, metadata, and JPEG encoding
- Upload final collage and commit status idempotently
- Broadcast generation start and result readiness

Gate:

- Golden fixture tests verify geometry and orientation
- Job retry cannot create duplicate active collages
- Heavy rendering does not run inside upload completion requests
- Failure is persisted and exposed to every participant

### Gallery

Deliverables:

- Add device-local completed-booth index, private collage-file cache, and thumbnail cache
- Add result query refresh and authorized URL renewal
- Implement gallery empty, loading, offline-cached, missing, and error states
- Implement Save and native Share

Gate:

- Completed booth reopens after app restart
- Expired download URL does not prevent opening the locally cached collage and refreshes when authorization remains valid
- Save permissions and sharing work on iOS and Android
- No raw participant credential is written to gallery metadata

### Error and reconnect hardening

Deliverables:

- Run a failure-mode audit across every screen and service
- Add bounded retry and cancellation policies with centralized configuration
- Reconcile foreground, reconnect, late join, host disconnect, expired booth, closed booth, and already-started capture
- Add correlation IDs and privacy-safe client diagnostics

Gate:

- Network link conditioning tests cover slow, lossy, and offline transitions
- No indefinite spinner exists
- Each terminal state has an explanation and recovery or exit action
- REST snapshot restores state after SignalR interruption

### Tests and security review

Deliverables:

- Complete domain, application, integration, mobile service, and physical-device test matrix
- Threat-model guest tokens, code guessing, rate limits, uploads, object access, and host actions
- Review logs and analytics for secrets and personal data
- Review dependency and container vulnerabilities
- Validate accessibility with screen reader, large text, contrast, and reduced motion

Gate:

- Critical authorization and idempotency behavior has meaningful tests
- No high-severity unresolved vulnerability is accepted silently
- Rate-limit and token-revocation tests pass
- Accessibility blockers are resolved or explicitly documented before release

### Deployment preparation

Deliverables:

- Choose and configure PostgreSQL, object storage, API host, worker topology, and monitoring
- Create production migrations and rollback procedure
- Configure TLS, secrets, CORS, storage lifecycle, media retention, backups, and restore testing
- Define SignalR scale-out plan if more than one API instance is used
- Add staged environment, smoke tests, dashboards, alerts, and runbooks
- Prepare Expo physical-device distribution and store metadata

Gate:

- Staging passes the complete two-phone and upload-to-collage flow
- Backup restore and migration rollback are rehearsed
- Signed URL and private-object policies are verified externally
- Operational owner can diagnose join, realtime, upload, and collage failures from runbooks

## Verification cadence

After every phase:

1. Build only affected projects, then run the full fast verification suite.
2. Run mobile lint, strict typecheck, and focused tests.
3. Run backend format check, build, unit tests, and applicable integration tests.
4. Review warnings and fix legitimate failures.
5. Inspect the diff for secrets, generated clutter, unrelated edits, giant files, and duplicated rules.
6. Update the phase checklist and architecture docs if an actual decision changed.
7. Record physical-device evidence when the phase touches camera, lifecycle, realtime, timing, save, or share behavior.

## Major technical risks

| Risk | Why it matters | Mitigation and evidence |
| --- | --- | --- |
| Mobile clocks and network paths are imperfect | Independent countdowns drift and late packets cause visibly different captures | Multiple low-RTT samples, monotonic anchor, future timestamp, uncertainty metric, actual error telemetry, mixed-network field tests |
| Camera shutter latency varies by device | Even accurate clocks do not guarantee identical exposure time | Prewarm camera, avoid remounts, measure scheduled-to-actual time per device, tune lead and late policies from physical tests |
| App suspension near capture | OS may pause timers or camera access | Foreground readiness rule, lifecycle reconciliation, visible missed-capture state, no false synchronization promise |
| SignalR messages are duplicated or missed | Roster and capture state can diverge | Event IDs, booth revision, snapshot reconciliation, outbox, idempotent handlers |
| Host loses connection | The session can appear stuck or privilege can move unsafely | Host credential recovery, clear Waiting for host state, reconnect grace, no automatic transfer in V1 |
| Participant set changes during capture | Completion criteria become ambiguous | Freeze expected IDs and create photo placeholders in the scheduling transaction |
| Signed upload misuse | A guest could overwrite or upload unexpected objects | Server-generated keys, participant ownership, short expiry, exact method/type/size policy, object verification, private bucket |
| Large images exhaust memory | Mobile upload or server collage worker can crash | Stream where possible, bound size and dimensions, decode with limits, normalize incrementally, worker memory metrics |
| EXIF orientation and crops produce bad collages | Final keepsake can be rotated or cut faces poorly | Orientation normalization, consistent crop policy, template fixtures, later optional focal metadata |
| PostgreSQL job queue contention | Rendering work can block API or duplicate | Short leases, `SKIP LOCKED`, unique job keys, separate worker deployment when measured load requires it |
| Booth-code guessing and public abuse | Six characters are usable but finite | Confusion-free cryptographic alphabet, expiration, rate limits by IP and code, uniform errors where appropriate, monitoring |
| Guest token leakage | Token grants booth-scoped access | TLS, secure storage, hashed server record, short retention, revocation, no logs or URLs containing token |
| Expo/native module compatibility | Camera, filesystem, upload progress, and sharing differ by SDK and platform | Use Expo-compatible packages selected during setup, development builds on physical phones early, no web-only fallback architecture |
| UI fixture polish hides missing behavior | Screens can look complete while real states fail | State matrices in `docs/UI.md`, connect behavior incrementally, require error/reconnect gates and physical demos |
| R2 and S3 semantics differ | Checksums, signed headers, and metadata behavior are not identical | Keep a narrow storage abstraction, provider contract tests, avoid relying on one provider-specific response |
| Data retention is undefined | Photos are sensitive and storage cost grows | Decide retention before production, automate lifecycle, publish clear policy, support deletion workflow |

## Stop conditions and decision points

- Do not start upload work until the two-phone scheduled capture milestone is reliable and measured.
- Do not add a message broker until PostgreSQL job and outbox behavior shows a measured need.
- Do not implement account authentication until guest session authorization is correct.
- Do not add more than four participants until timing, collage templates, lobby density, and upload behavior are proven.
- Do not promise automatic host transfer without a product and security decision.
- Do not deploy more than one API instance without a tested SignalR scale-out and shared presence strategy.

## Immediate next phase after plan approval

Begin with Architecture and project setup, then Design system and UI. The first implementation slice should produce a navigable native shell with real design tokens, reusable controls, and fixture-driven Welcome, Create, Join, Lobby, Camera, and Countdown screens. It should not yet invent backend behavior or show a fake booth code as if it came from a server.
