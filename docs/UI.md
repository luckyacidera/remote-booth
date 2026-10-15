# RemoteBooth Mobile UI Direction

Status: design baseline derived from the supplied reference

## Design read

Reading this as a native social camera app for friends, with a playful premium iOS language, leaning on crisp system typography, warm off-white surfaces, one disciplined violet accent, friendly portrait imagery, and dark immersive capture states.

Design dials:

- `DESIGN_VARIANCE: 5` - familiar native layouts with a few expressive photo compositions
- `MOTION_INTENSITY: 4` - tactile state transitions and countdown feedback, no decorative choreography
- `VISUAL_DENSITY: 4` - compact enough for an active lobby, spacious enough to feel calm

The requested Taste skill explicitly excludes native mobile and real-time collaboration. Its brief inference, visual restraint, consistency locks, state completeness, copy audit, and accessibility checks apply here. Web layout, hover, and scroll-animation prescriptions do not.

## Reference audit

The 1448 x 1086 mockup is a visual board, not a complete product specification. It contains a brand panel and nine mobile examples: Welcome, Create Booth, Join Booth, Waiting Room, Camera Preview, Countdown, Photo Review and Uploading, Final Photo, and Gallery.

### Preserve

- Friendly, immediate social tone
- Bold but compact wordmark and short value proposition
- Warm near-white background rather than a purple canvas
- Violet reserved for primary actions, focus, and selected choices
- Strong black-violet typography hierarchy
- Generous side margins and clear bottom actions
- Soft elevated cards with consistent radii
- Circular, photo-based participant avatars
- Compact participant statuses that are readable at a glance
- Dark camera and countdown surfaces that focus attention
- Large local photo preview
- Collage as a keepsake, not a utilitarian grid
- Gallery rows led by collage thumbnails and simple metadata

### Correct for product behavior

| Mockup depiction | Production behavior |
| --- | --- |
| Create screen shows a booth code before creation | Code appears only after a successful server response, in a distinct success state |
| Create flow appears to omit display name | Booth name and display name are required; theme is optional |
| Join screen appears to omit display name | Code and display name are both required |
| Lobby action says Start Countdown | Host action says Start Photo; the server schedules the timestamp, then countdown begins |
| Camera includes participant portraits | Portraits show readiness only; no remote live video is ever shown |
| Countdown is a glowing independent numeral | Numeral is derived from scheduled server time; glow is softened to avoid a generic neon effect |
| Review and upload appear simultaneous | User first chooses Retake or Use Photo; upload states begin only after acceptance |
| Final action says Download | Native mobile label is Save; Share uses the platform share sheet |
| Gallery looks server-global | V1 gallery is device-local history that refreshes authorized remote records |

### Do not reproduce literally

- The phone frames, screen labels, and marketing copy surrounding the phones
- Illustration assets embedded in the flattened reference
- Decorative confetti on every screen
- Tiny text or status dots without semantic purpose
- Excessive outer glow around countdown elements
- Fake participant content or fake booth codes in live states

## Visual foundation

### Theme behavior

The main product surfaces use a light appearance. The camera, countdown, review, and immediate post-capture transition use a coordinated dark media appearance. This is a task-context shift, not arbitrary section-level theme switching. System bars, navigation chrome, and transition backgrounds change together to avoid a flash of the wrong theme.

V1 does not require an independent global dark mode. Camera media screens always use the dark token group for reliable preview contrast. A future full app appearance setting can swap semantic tokens without changing components.

### Color tokens

Names are semantic. Components do not use raw hex values.

| Token | Light value | Use |
| --- | --- | --- |
| `color.background` | `#FAF8FB` | Primary light screen background |
| `color.surface` | `#FFFFFF` | Inputs, elevated rows, result surfaces |
| `color.surfaceSubtle` | `#F4F0F7` | Quiet grouped areas and selected-neutral states |
| `color.textPrimary` | `#171426` | Main text |
| `color.textSecondary` | `#6B6574` | Supporting copy |
| `color.textTertiary` | `#8B8493` | Metadata and inactive hints |
| `color.accent` | `#6B3DDA` | Primary actions and selected focus |
| `color.accentPressed` | `#5530B8` | Pressed primary actions |
| `color.accentSoft` | `#EEE8FB` | Selected theme and quiet accent surface |
| `color.border` | `#E5DFE8` | Inputs and cards |
| `color.borderStrong` | `#CBC3D1` | Focus-independent high-visibility boundaries |
| `color.success` | `#267A4C` | Ready and uploaded states |
| `color.successSoft` | `#E8F5ED` | Ready badge background |
| `color.warning` | `#9A5B12` | Waiting or delayed state |
| `color.warningSoft` | `#FFF1DE` | Waiting badge background |
| `color.danger` | `#B83E50` | Errors and destructive confirmation |
| `color.dangerSoft` | `#FCE9ED` | Error background |
| `color.cameraBackground` | `#0D0B12` | Camera and countdown background |
| `color.cameraSurface` | `#19151F` | Dark controls and overlays |
| `color.cameraText` | `#F8F5FA` | Primary dark-surface text |
| `color.cameraMuted` | `#B8B0C0` | Supporting dark-surface text |
| `color.scrim` | `rgba(13, 11, 18, 0.56)` | Text protection over camera preview |

The violet accent is brand-directed, so the skill's default purple warning is intentionally overridden. No blue-purple mesh, luminous button shadow, or gradient text is used. A very restrained violet value shift may be used inside the primary button only if it passes contrast and looks stable on both platforms.

### Typography tokens

Use the platform system font: San Francisco on iOS and the platform sans on Android. This gives RemoteBooth the requested native iPhone character, supports Dynamic Type, avoids font-loading instability, and keeps Android readable.

| Token | Size / line height | Weight | Typical use |
| --- | --- | --- | --- |
| `type.display` | 34 / 40 | 750 or platform heavy | Welcome wordmark and countdown supporting result |
| `type.title1` | 28 / 34 | 700 | Screen-defining result titles |
| `type.title2` | 22 / 28 | 700 | Screen headers and booth code |
| `type.title3` | 18 / 24 | 650 | Card titles and key state text |
| `type.body` | 16 / 23 | 400 | Primary copy and inputs |
| `type.bodyStrong` | 16 / 22 | 600 | Buttons and row names |
| `type.callout` | 14 / 20 | 500 | Helper text and status copy |
| `type.caption` | 12 / 16 | 500 | Metadata and compact labels |
| `type.code` | 30 / 36 | 750 with 2 px tracking | Booth code only |

Use at most three text levels on one normal screen. Avoid all-caps labels. Booth codes use tabular numerals where the platform supports them.

### Spacing tokens

Base unit: 4 px.

```text
space.1 = 4
space.2 = 8
space.3 = 12
space.4 = 16
space.5 = 20
space.6 = 24
space.8 = 32
space.10 = 40
space.12 = 48
space.16 = 64
```

Default screen horizontal inset is 20 px on compact phones and 24 px on wider phones. Content width remains centered on tablets with a 560 px form maximum and a wider gallery/result composition where useful. Bottom actions include safe-area inset plus at least 12 px breathing room.

### Radius tokens

The shape system has explicit roles:

```text
radius.input = 12
radius.control = 14
radius.card = 18
radius.photo = 20
radius.sheet = 28
radius.round = 999
```

`radius.round` is reserved for circular avatars, circular icon buttons, and compact capsule badges. Full-width buttons use `radius.control`, not arbitrary pills. This keeps the reference's softness without making every element a capsule.

### Border, shadow, and opacity

```text
border.hairline = platform one-pixel hairline
border.regular = 1
shadow.card.ios = y 6, blur 20, color rgba(42, 25, 57, 0.08)
shadow.card.android = elevation 2 with tinted ambient treatment where supported
opacity.disabled = 0.42
opacity.pressed = 0.88
opacity.scrim = 0.56
```

Cards use either a border or a shadow based on hierarchy, rarely both. Participant rows use a subtle border and grouped spacing. Result and booth-code cards may use the tinted shadow because they are meaningful elevated objects.

### Icon and motion tokens

Use one React Native icon family throughout. Preferred implementation is Phosphor React Native at regular weight, with filled variants only for selected or success states. Confirm package compatibility during setup before importing it.

```text
icon.sm = 16
icon.md = 20
icon.lg = 24
icon.xl = 28
motion.instant = 100 ms
motion.fast = 160 ms
motion.standard = 240 ms
motion.slow = 360 ms
```

Animations use transform and opacity. Use native-driver or UI-thread execution where available. Every nonessential motion has a reduced-motion path. Countdown remains readable with all scale and pulse effects disabled.

## Core components

### Buttons

`PrimaryButton`

- 52 px minimum height, 100 percent available width by default
- Solid accent background and high-contrast text
- States: idle, pressed, focused, loading, disabled
- Loading preserves width and label context
- Optional leading icon, never both leading and trailing decoration

`SecondaryButton`

- Same geometry as primary
- Surface fill, visible border, primary text
- Used for Join with Code, Retake, Invite More, and non-destructive alternatives

`IconButton`

- 44 x 44 px minimum target
- Circular or rounded-square based on context
- Requires accessibility label and optional state value
- Used for back, copy, flash, switch camera, settings, and close

### Structure and input

`ScreenHeader`

- Native-safe top inset, leading back or menu action, centered or leading title based on route
- Optional single trailing action
- Does not duplicate the large content title when both would compete

`Input`

- Visible label above the field
- 52 px minimum field height
- Helper or error below
- Never uses placeholder as the only label
- Code variant auto-capitalizes, strips whitespace, uses six-character limit, and provides grouped character feedback without six separate inaccessible fields

`ThemeCard`

- Photo or texture preview, short name, and selected border/check
- Horizontally scrollable when compact
- Theme choice remains optional and defaults to Classic

### People and status

`Avatar`

- Real photo when available, initials fallback with deterministic quiet tint
- Sizes: 32, 40, 52, 72
- Accessible name is supplied by parent context

`ParticipantAvatar`

- Avatar plus semantic ring or badge for ready, waiting, disconnected, or uploaded
- Color is backed by an icon or text label, never used alone

`ParticipantRow`

- 52 px avatar, display name, optional Host label, status text, and contextual trailing indicator
- The entire row is not tappable unless it has a real action

`StatusBadge`

- Compact text and optional icon
- Variants: neutral, ready, waiting, reconnecting, uploaded, failed
- Status dots appear only when they communicate actual connection state

### Product objects and states

`BoothCodeCard`

- Large six-character code, Copy and Share actions, expiration helper text when relevant
- Shown only after server success
- Copy action provides haptic and accessible confirmation

`PhotoCard`

- Fixed aspect ratio with correct image crop and loading placeholder
- Supports local URI, authorized remote URI, progress overlay, and failed state

`LoadingState`

- Shape-matched skeleton for participant rows, gallery cards, or result canvas
- Avoids a generic full-screen spinner for long operations

`EmptyState`

- One clear sentence and one useful action
- Gallery example: `Your finished booths will appear here.` and `Create Booth`

`ErrorState`

- Plain explanation, primary recovery action, optional diagnostic code hidden behind Details
- Never reduces a connection failure to a toast that disappears

## Screen specifications

### Welcome

- Safe, calm light canvas
- Compact brand mark and RemoteBooth wordmark in the upper-middle region
- Value proposition: `Take photos together, even from far away.`
- One friendly image composition inspired by the reference, supplied as a real raster asset rather than recreated with decorative component boxes
- Create Booth primary action and Join with Code secondary action near the safe-area bottom
- Gallery icon button in the header with an accessible label
- No feature-card stack or marketing copy overload

States: first launch, returning user with gallery shortcut, offline warning. Create and Join remain visible offline but explain that internet is required before submitting.

### Create Booth

Initial form:

- Booth name
- Display name
- Maximum participants selector: 2, 3, or 4
- Optional photo treatment selector: Classic, B&W, Vintage, Film
- Frame selector: Classic, Spotify, Instagram, Scrapbook, or Midnight
- Create Booth primary button

The selector explains the fixed plan in one line: two-person booths take two photo rounds; three- and four-person booths take one. Capacity cannot be set below two or above four.

Successful creation replaces the form action area with a BoothCodeCard, Copy, Share, and Enter Lobby. The transition is a simple fade and vertical reposition. Pending prevents duplicate submission. Failure preserves all entered values.

### Join Booth

- Six-character code input with uppercase normalization
- Display name input
- Join Booth primary action
- Clear field-level validation
- Friendly empty illustration may appear only if a real asset exists and does not push the keyboard-focused form off screen

Errors distinguish invalid format, booth not found, expired, closed, full, and network unavailable.

### Lobby

- Booth name, host label, code, and compact Copy/Share control
- Connection banner appears only when state is not Connected
- Participant count and list
- Each row shows display name, host role, readiness, and connection status
- Host bottom actions: Invite More secondary and Start Photo primary
- Guest bottom state: Ready or Open Camera depending on camera flow, plus `Waiting for host` when appropriate
- Start Photo is disabled with a specific helper reason, such as `Ana is not ready yet`

Roster changes animate by brief position and opacity transition. Reordering is avoided. Duplicate SignalR events must not flash or duplicate rows.

### Camera

- Dark edge-to-edge surface with local camera preview
- Top scrim contains booth name, participant count, and close/back action
- Compact avatar row shows readiness only
- Bottom scrim contains flash, Ready, and switch-camera controls
- Persistent helper: `Your friends are using their own cameras.`
- Permission denied state replaces the preview with explanation and Open Settings
- Unsupported flash control is hidden, not disabled without explanation

Camera preview is never placed inside a tiny decorative card. It owns the screen while respecting safe-area controls.

### Countdown

- Camera can remain visible behind a stronger scrim or transition to a near-black field depending on capture reliability and Expo Camera behavior
- Large numeral centered in a restrained violet ring
- Participant avatars remain compact at top
- Text below says `Get ready` and a short cue such as `Look at the camera`
- Final state says `Capture` and triggers haptic feedback if enabled

The ring may use one scale pulse per displayed value. It does not spin, loop, or use an outer neon cloud. Reduced-motion mode changes only text and numeral.

### Photo review

- Large local captured photo with rounded media corners
- Booth name and participant context remain compact
- Retake secondary and Use Photo primary at bottom
- Use Photo freezes the accepted local file and moves into upload states
- Retake returns to the camera for the current capture round and preserves participant count, frame style, and round progress

For a two-person booth, accepting round one moves both participants into the second camera/countdown round. Round two then continues to upload and waiting. Three- and four-person booths continue after round one.

Upload state keeps the photo visible, replaces actions with semantic progress, and exposes Cancel or Retry when valid. Percentage appears only when byte progress is measurable. Otherwise use `Preparing photo` or `Verifying upload`.

### Waiting for others

- Light or dark media surface may be chosen based on transition continuity; V1 should use the dark media tokens immediately after upload
- Clear summary: `3 of 4 photos received`
- Participant rows show Reviewing, Uploading, Uploaded, Failed, or Disconnected
- Collage generation has a distinct `Putting your photos together` state
- Connection loss remains visible without erasing persisted progress

### Final collage

- Light result canvas to make the keepsake feel tangible
- Booth name and capture date
- Collage rendered as one image returned by the server
- Save and Share equal secondary actions
- Create Another Booth primary action
- Success confirmation for save is accessible and does not rely only on a transient icon

One-to-four-person templates preserve consistent outer margins and brand metadata. Do not assemble the production collage from separate remote images in the mobile view.

Frame style is independent from photo treatment. Strip and grid previews support Classic, Spotify, Instagram, Scrapbook, and Midnight treatments. Brand-inspired options use color and composition only; they do not reproduce third-party logos. A two-person result uses four slots from two capture rounds. V1 creation does not allow a one-person booth, although historic one-person gallery fixtures may remain renderable.

### Gallery

- Header: My Booths, back/menu action, optional filter only when filters exist
- Rows or cards led by a 4:3 collage thumbnail
- Booth name, localized date, participant count
- Completed content only; failed or incomplete active sessions belong to recovery, not permanent gallery history
- The app caches the completed collage in private app storage; the gallery does not depend on a signed URL remaining valid
- Opening an item shows the local saved result, then refreshes authorized metadata when online, with the same Save and Share actions
- Empty, loading, offline-cached, missing-remote, and error states are explicit

## Responsive behavior

- Support compact phones without shrinking tap targets or body text
- Form content scrolls above the keyboard and keeps the active field visible
- On wider phones and tablets, cap form and lobby widths rather than stretching controls edge to edge
- Gallery can switch to a two-column grid on tablets
- Collage result uses the largest size that fits while keeping primary actions reachable
- Respect safe areas, display cutouts, Android navigation modes, and landscape camera controls
- Camera and countdown support landscape only if physical-device tests confirm the full control set remains safe; otherwise V1 locks active capture to portrait with an explanatory prompt

## Interaction and feedback

- Pressed buttons scale to 0.98 or reduce opacity, then return with a short eased transition
- Haptics: light on copy and ready, warning on countdown start, selection on each numeral, success on capture and collage ready; all subject to platform setting and user preference
- Roster insertions use a single short layout transition
- Upload progress changes continuously only in the isolated progress component
- Result arrival uses a brief fade and scale from 0.98 to 1
- No perpetual floating, shimmer outside loading, parallax, or decorative confetti loops

## Accessibility checklist

- Minimum 44 x 44 pt or dp touch target
- Dynamic Type support through practical accessibility sizes
- Body and control text meet WCAG AA equivalent contrast targets
- White primary-button text is verified against accent and pressed colors
- Every input has a persistent label and linked error
- Every icon-only action has a concise accessibility label
- Status is represented by text or icon plus color
- Countdown announces changes without flooding the screen reader; provide one polite announcement per value
- Camera controls expose selected state, availability, and value
- Focus moves to the first invalid field after submission
- Reduced motion removes pulse and scale while preserving timing information
- Photo content has functional descriptions based on booth and participant context, not invented visual detail
- Error messages state what happened and how to recover

## Asset plan

The flattened mockup cannot be sliced into production assets. Before UI implementation is considered visually complete, create or obtain:

- App icon and small in-app mark
- Welcome social illustration at phone-friendly aspect ratio
- Optional join illustration
- Theme previews for Classic, B&W, Vintage, and Film
- Believable development-only participant portraits with documented usage rights
- Gallery and collage fixture images for tests and previews

Real user photos replace fixture portraits in the product. Development fixtures stay clearly marked and never ship as fake user content in production state.

## Pre-flight review for implementation

- The current screen has one obvious primary action
- Violet is an accent, not a background default
- Radius roles are consistent
- Cards communicate grouping or elevation, not decoration
- Button and form contrast passes
- Visible text has been copy-audited
- Loading, empty, error, offline, and reconnect states exist
- Motion communicates feedback or state transition
- Reduced motion works
- Camera preview is local only
- Countdown uses scheduled server time
- Code appears only after server creation
- Join includes display name
- Upload begins only after Use Photo
- No embedded screenshot or flattened mockup is used as the application UI
