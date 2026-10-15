# RemoteBooth Product Definition

Status: architecture baseline for implementation

## Product statement

RemoteBooth lets people in different places take a group photobooth picture at approximately the same moment. Every participant uses the camera on their own phone. The service coordinates a future capture time, collects the accepted photos, and later produces one shared collage.

The supplied mockup is the primary visual reference. Text and labels embedded in that image are reference content, not additional requirements. Where the mockup and this product definition differ, this document controls behavior while `docs/UI.md` preserves the intended visual character.

## Product principles

1. Guest first. Creating or joining a booth must not require an account.
2. Local camera only. No participant sees another participant's live preview.
3. Schedule, do not shout. Capture uses a shared future server timestamp, never a latency-sensitive `capture now` message.
4. Persistent truth. REST and PostgreSQL hold authoritative state. SignalR only accelerates delivery of changes.
5. Clear waiting. Every network, readiness, upload, and collage state explains what is happening and what the user can do.
6. Honest synchronization. The app reports perceptual synchronization and records timing error. It does not promise frame-perfect capture.
7. Small and social. V1 favors a polished two-to-four-person booth over an unbounded room.

## Users and jobs

### Host

The host wants to create a lightweight shared moment, invite friends, confirm that everyone is ready, and start one coordinated photo sequence.

### Guest participant

The guest wants to join with a short code, use a display name, prepare their own camera, and receive the same final result without creating an account.

### Returning user

The returning user wants to find completed booths stored on their device and save or share the finished collage again.

## V1 scope

### Included

- iOS-first Expo application with Android compatibility
- Guest booth creation and joining
- Six-character human-friendly booth codes
- Two to four active participants per booth
- A fixed capture plan: two rounds for a two-person booth, one round for a three- or four-person booth
- Real-time lobby membership, readiness, and connection status
- Local front and rear camera preview and capture
- Server-scheduled countdown with clock-offset estimation
- Photo review, retake, accept, upload progress, retry, and cancellation
- Direct signed upload to S3-compatible object storage
- Asynchronous collage generation for the supported two-to-four-participant capture plans
- Save and native share actions
- Device-local gallery index backed by server collage URLs
- Reconnection, expired-booth, and visible failure states
- Backend authorization, rate limiting, structured logging, validation, and tests for critical rules

### Explicitly excluded from V1

- Live video or audio streaming
- Viewing another participant's camera preview
- Required user accounts or social profiles
- Public booth discovery
- More than four active participants
- Automatic host transfer
- Video, GIF, burst, or user-configurable multi-shot sessions beyond the fixed V1 capture plan
- Collaborative collage editing
- End-to-end encrypted media
- Guaranteed millisecond-accurate capture

Authentication can be added later by linking an authenticated user to a participant session. Booth membership and host authority must not depend on an account existing.

## Primary journeys

### Create a booth

1. The user opens RemoteBooth and chooses Create Booth.
2. The user supplies a booth name, display name, maximum participant count, optional photo treatment, and frame style.
3. The mobile app submits the request and shows an in-place pending state.
4. Only after the server commits the booth does the app show the generated code.
5. The host can copy the code, open the native share sheet, or enter the lobby.
6. The participant credential is stored in platform secure storage before entering the lobby.

### Join a booth

1. The user chooses Join with Code.
2. The user enters a six-character code and display name.
3. The client trims whitespace and normalizes the code to uppercase.
4. The server validates booth status, capacity, rate limits, and display name.
5. The server creates a participant and returns an opaque participant credential.
6. The app connects to the booth SignalR group, fetches the current booth snapshot, and opens the lobby.

### Prepare and capture

1. Each participant enters their own camera screen and grants camera permission.
2. Camera readiness is separate from lobby presence. A participant becomes ready only after the camera is initialized and they press Ready.
3. Start Photo is enabled for the host when the booth is open, no capture is active, at least one participant is present, and every active participant is ready.
4. The host starts the sequence with an idempotent request.
5. The server freezes the expected participant set, creates the capture session and its one- or two-round shot plan, creates photo placeholders, and schedules the first capture several seconds in the future.
6. SignalR broadcasts the same absolute UTC capture timestamp to every participant.
7. Each client renders the countdown from its synchronized server-time estimate and captures locally at the scheduled instant.
8. The device records its actual local capture timestamp and estimated synchronization error.
9. A two-person booth returns to the camera for its second scheduled round after both participants accept the first photo. Three- and four-person booths continue after one round.

### Review and upload

1. The captured image is shown locally with Retake and Use Photo actions.
2. Retake is allowed while the capture session accepts replacements. It changes only that participant's photo.
3. Use Photo begins the upload workflow.
4. The app asks the API for a signed URL. The server chooses the storage key.
5. The app uploads directly to object storage, then notifies the API with upload metadata and an idempotency key.
6. The app shows preparing, uploading, uploaded, failed, retrying, and cancelled states.
7. After completion, the user sees booth-level progress such as `3 of 4 photos received` plus participant-specific status.

### Receive the collage

1. When all expected photos are verified, the server enqueues collage generation outside the upload request.
2. A worker downloads sources, corrects orientation, crops to the template, renders metadata, uploads the JPEG, and commits the collage record.
3. SignalR announces that generation started and later that the collage is ready.
4. The result screen supports Save, Share, and Create Another Booth.
5. The device caches the completed collage plus a compact gallery entry. Opening it works from the local collage and refreshes authorized server metadata when available.

## Product rules

### Booth code

- Exactly six uppercase characters
- Generated with a cryptographically secure random source
- Alphabet excludes visually confusing characters: `0`, `O`, `1`, `I`, and `L`
- Enforced by a unique database index
- Generation retries on the rare unique-key collision
- Never derived from a sequential identifier
- A booth expires 24 hours after creation by default; the duration is configuration, not scattered application logic
- Expired codes are not immediately recycled as an intentional feature. Reuse can occur naturally only after old data no longer conflicts with the unique index policy

### Capacity and membership

- V1 requires at least two and allows at most four active participants
- The host chooses a maximum participant count of two, three, or four during booth creation
- Display names are trimmed, 1-40 user-perceived characters, and need not be unique
- A participant identity belongs to one booth and one stored device credential
- Refresh or reconnect resumes the existing participant when the credential is valid
- A duplicate join without a credential creates a distinct participant if capacity allows
- The server derives `IsHost`; the client can never assert it

### Readiness

- Ready means camera permission is granted, the camera is initialized, the app is foregrounded, a recent clock estimate exists, and the participant explicitly confirmed readiness
- Backgrounding or losing camera availability clears effective readiness
- A transient SignalR disconnect shows Reconnecting but does not immediately delete the participant
- After a configurable disconnect grace period, the participant is shown as disconnected and excluded from a new capture's eligible set until they reconnect and become ready again
- Existing capture sessions keep their frozen expected participant set

### Host disconnect

- The original host can recover authority by reconnecting with the same participant credential
- Other participants cannot start a capture while the host is disconnected
- The lobby clearly says Waiting for host and keeps reconnection active
- Automatic host transfer is deferred because it changes authorization and social expectations. A future explicit transfer command can be added without changing booth identity

### Capture session

- Only the host participant may schedule a capture
- Only one active capture session exists per booth
- Scheduling freezes the expected participant IDs and capture plan
- Two-person booths contain two ordered capture shots; three- and four-person booths contain one
- Every capture shot has its own requested timestamp and can be armed only once per participant
- A late joiner may observe that a capture is in progress but is not added to the current expected set
- Duplicate start requests with the same idempotency key return the existing capture
- Replayed or duplicate events cannot trigger a second local capture for the same capture ID
- A client that receives a slightly late event captures immediately within the configured late tolerance and records the delay
- A client outside the late tolerance reports a missed capture and offers a server-authorized retry path

### Photo and collage

- Each expected participant owns one active photo slot per capture shot
- A replacement upload supersedes the prior object only through a server-authorized flow
- The API verifies booth membership, participant ownership, capture status, content type, size, and object existence before completion
- Source photos remain private and are accessed through short-lived signed URLs or the backend worker identity
- Collage generation is idempotent per capture session
- The final collage uses a deterministic template selection from frame style, participant count, and capture-shot count

## Lifecycle states

### Booth status

| State | Meaning | Allowed next states |
| --- | --- | --- |
| `Open` | Participants may join and prepare | `Capturing`, `Closed`, `Expired` |
| `Capturing` | A capture is scheduled, reviewing, uploading, or rendering | `Open`, `Completed`, `Closed`, `Expired` |
| `Completed` | A collage is available | `Open`, `Closed`, `Expired` |
| `Closed` | Host or service closed the booth | none |
| `Expired` | Expiration time passed | none |

A completed booth may return to `Open` for a new capture only through a future explicit Repeat Photo flow. The first implementation may close the active experience after one completed capture while retaining a compatible state model.

### Capture status

| State | Meaning |
| --- | --- |
| `Scheduled` | Expected participants and capture time are fixed |
| `Capturing` | Scheduled time has arrived |
| `Collecting` | Participants are reviewing or uploading |
| `Generating` | All required uploads are verified and collage work is running |
| `Completed` | Collage is ready |
| `Failed` | Capture or collage cannot complete without retry or intervention |
| `Cancelled` | Host or service cancelled before completion |

### Photo status

Server-persisted states are `AwaitingUpload`, `UploadAuthorized`, `Uploaded`, `Verified`, `Failed`, and `Superseded`.

Local UI states include `Captured`, `Preparing`, `Uploading`, `Retrying`, and `Cancelled`. Byte-transfer percentage and image preparation remain on the device. They are never presented as authoritative booth state.

## Acceptance criteria for the initial milestone

The first field-test milestone is complete when two physical phones on independent network conditions can reliably perform this flow:

1. Phone A creates a booth and receives a server-generated code.
2. Phone B joins with that code and a display name.
3. Both phones see the same participant roster after reconnect-safe synchronization.
4. Each phone opens its own camera and becomes ready.
5. Only Phone A, as host, can start the photo.
6. Both phones receive one capture session with the same scheduled timestamp.
7. Both countdowns are derived from synchronized server time.
8. Both devices capture locally for two ordered rounds and record requested and actual timestamps for each round.
9. Backgrounding, temporary disconnection, duplicate events, and a late event produce visible, recoverable states instead of silent failure.

Photo upload, collage generation, and gallery are the next milestone and do not block this first field test.

## Success measures

- Median create-to-lobby time under normal connectivity
- Join success rate for valid, unexpired codes
- Reconnection recovery rate without duplicate participants
- Percentage of scheduled participants that capture exactly once
- Distribution of absolute synchronization error in milliseconds
- Percentage of sessions where all expected uploads complete without manual retry
- Collage generation success and p95 duration
- Permission-denial and upload-failure recovery rate

The implementation must emit privacy-safe operational metrics for these measures without logging participant tokens, signed URLs, or photo contents.
