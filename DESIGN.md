# TOW design

TOW is a real-time 3D game: a tug in low orbit grapples debris and slings it into a furnace satellite
before it hits the station. This file records the design as the source implements it (stage 1 of 3).
The menus, HUD pieces and end screen belong to the protected platform kit (`src/platform`); the game
sets their colours and words and draws its own overlay on the kit's HUD canvas.

## Tokens

### Colour

| Token | Value | Where |
| --- | --- | --- |
| accent | `#ff9a3c` furnace orange | kit theme: buttons, objective rule, meters (`src/game/index.ts`, `gameDefinition.theme`) |
| ink | `#eef3fa` | kit theme: text |
| surface | `#070b16` | kit theme: panels |
| space | `#02030a` | scene background (`src/game/world.ts`) |
| furnace marker | `rgba(255,150,70,.95)` | overlay (`src/game/overlay.ts`, `COLORS`) |
| station marker | `rgba(130,230,170,.9)` | overlay |
| threat | `rgba(255,80,60,.95)` | overlay: debris closing on the station, tension over the limit, station hit edge |
| grapple target | `rgba(120,225,255,.95)` | overlay: piece the claw would take; tension ring when safe |
| held piece | `rgba(255,220,120,.95)` | overlay: piece on the tether; tension ring near the limit |
| debris | `rgba(225,232,245,.45)` | overlay: every other piece in range |

Meaning never rests on colour alone: threats also get off-screen arrows (and pulse unless reduced
motion is on), the tension ring fills by length, and the grapple target carries the word "Grapple".

### Light and materials

Sun: warm directional light `#fff2dc`, 3.2, with shadows (1024 medium, 2048 high, off on low).
Earthshine: hemisphere `#2a3458` / `#3f78b8`, 1.6; ambient `#505868`, 0.6; cool fill `#9cc4ff`, 0.9.
Furnace: point light `#ff7a2a`, 140 to 640 on a burn. Bloom 0.6 strength on medium and high.

### Typography

One family, the system UI sans (`system-ui, -apple-system, Segoe UI, sans-serif`), as the kit uses.
The game adds one size of its own: overlay labels at 600 weight, 13px (`src/game/overlay.ts`,
`FONT`). Everything else is the kit's scale.

### Spacing

Overlay labels sit on an 18px plate with 5px side padding. Markers keep a 22px margin inside the
free area that `kit.hud.layout()` reports, which `hudroom.ts` insets by a further 8 to 20px.

## Components

- **Title screen (kit):** name TOW, tagline "Grapple the junk. Feed the furnace. Save the station.",
  a three-sentence briefing, a Storm choice (Standard or Severe) and Play.
- **HUD (kit):** objective "Burn debris in the furnace to clear the lane: n of 24"; meters Station
  hull, Fuel and Tether (only while towing); counters Burned, Storm front and Score; short notices.
- **Crosshair (kit):** shown during play; the claw fires along it.
- **Overlay (game, `overlay.ts`):** corner brackets on the grapple target, held piece and
  debris; a diamond and distance for the furnace; a diamond for the station when 30 m away or more;
  edge arrows for the furnace, the station and threats off screen; a tension arc and a strain arc
  around the crosshair; a dark vignette and a red edge when the station is hit or failing.
- **End screen (kit):** "Lane clear" or "Station lost", one sentence of why, and five result lines
  (time, debris burned, station hits, long throws, tethers snapped).

## Responsive behaviour

The overlay is laid out again every frame from `kit.hud.layout()` through `hudroom.ts` and clipped
to the free area plus the gap in the top row (`keepClear`), so it never draws over the kit's pieces:

- **wide** (desktop, tablet): markers across the whole free area; edge arrows at its border.
- **upright** (phone up to 600 wide): the kit stacks the meters and counters along the bottom; the
  markers' room shrinks to the space above them and below the objective.
- **short** (phone on its side): the counters move into the top row; the markers use the
  free area beside the touch buttons.

Checked in headless Chromium at 1280x720, 390x844 and 844x390, title and play (see README).

## Motion

Camera shake, the hit flash and the threat pulse are off when the player asks for reduced motion
(`kit.reducedMotion`); the shield glow on a hit is dimmed.
