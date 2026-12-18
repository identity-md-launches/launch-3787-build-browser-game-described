# TOW design

TOW is a real-time 3D game: a tug in low orbit grapples debris and slings it into a furnace satellite
before it hits the station. This file records the design as the source implements it (stage 2 of 3:
depth). The menus, HUD pieces and end screen belong to the protected platform kit (`src/platform`);
the game sets their colours and words and draws its own overlay on the kit's HUD canvas.

## Systems and how they feed each other

| System | What it does | Feeds / is fed by |
| --- | --- | --- |
| Tether (`index.ts`) | Grapple a piece, tow it on a spring tether, reel in, sling it where you aim. Tension above the limit builds strain; full strain snaps the tether (1.5 s claw cooldown). | Heavy pieces and boosting raise tension. Whip sling needs tension. |
| Fuel (`index.ts`) | Thrust, boost and sling cost fuel. Empty tanks cut thrust to 20%. | Every burn refuels (0.1 per unit of mass). Docking at the station tops up slowly. Mines drain it. |
| Whip sling (`index.ts`) | Slinging while tension is at 72% or more of the limit (the ring is yellow) throws 1.55x faster, scores 1.6x and charges the flare 1.5x. | The risk is the snap: the same tension that arms a whip is close to breaking the tether. |
| Furnace flare (`index.ts`, action Flare) | Burns fill the flare charge (20% / 15% / 13% per unit of mass on Calm / Rough / Wild). When full, Flare lances up to three threats nearest the station (mines near the tug included). | Fed only by burning; is the main answer to mines and to the surge. |
| Ion mines (`debris.ts`) | Second hazard. Seek the tug inside 36 m. Grappling one shorts the tether (fuel -6%, 1.2 s claw lockout). Touching one blows it (fuel -20%, tug thrown, tether cut). | Cleared by thrown debris, the flare, or the furnace. A blast flings every piece within 17 m outward (towards or away from the station) and lights other mines in reach: chain blasts. |
| Debris storm (`storm.ts`) | Scrap, then panels, hulks (heavy, hard on the tether) and venting tanks (lurch off course), in a trickle plus storm fronts every 55 s. | Speed and spawn rate rise with time and with progress. |

## The run

1. **Lesson (calm before the storm).** One slow scrap drifts in front of the tug. The objective walks
   through it ("Aim at the marked scrap and ... grapple it", then "Tow it into the furnace glow, or
   aim at the furnace and ... sling"). Nothing else spawns until that first burn, or 45 s pass.
2. **Build.** The storm arms. Panels join at 15 s, hulks at 45 s, tanks at 85 s; fronts every 55 s,
   from the third front with a mine. Mines start on their own clock (110 / 75 / 45 s) and come more
   often as the storm builds. Hints arrive when each thing first appears (first mine, flare ready,
   whip throw after the third grab).
3. **Peak: the heart of the storm.** At 75% of the quota a surge breaks: a five-piece front with two
   mines, fronts every 26 s with two mines each, faster spawns, a purple edge on the view and a low
   drone.
4. **Ending.** The last burn clears the lane: the supply ship flies in for 5 s and the run ends "Lane
   clear". Three station hits end it "Station lost".

Measured with a scripted pilot in the headless simulation (see README): Calm 3:54, Rough 3:24 to
3:42, Wild 4:21, all won; a tug that does nothing loses the station at 110 s / 93 s / 83 s.

### Difficulty (title screen option "Storm")

| Choice | id | Pace | Quota | Flare per mass | First mine | Mine gap | Pieces in flight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Rough (default) | `standard` | 1.0 | 24 | 0.15 | 75 s | 38 s | 18 |
| Calm | `calm` | 0.8 | 20 | 0.20 | 110 s | 50 s | 14 |
| Wild | `severe` | 1.25 | 30 | 0.13 | 45 s | 26 s | 22 |

Best scores are kept per choice (`best`, `bestCalm`, `bestHard`).

## Tokens

### Colour

| Token | Value | Where |
| --- | --- | --- |
| accent | `#ff9a3c` furnace orange | kit theme: buttons, objective rule, meters (`src/game/index.ts`, `gameDefinition.theme`) |
| ink | `#eef3fa` | kit theme: text |
| surface | `#070b16` | kit theme: panels |
| space | `#02030a` | scene background (`src/game/world.ts`) |
| furnace marker | `rgba(255,150,70,.95)` | overlay (`src/game/overlay.ts`, `COLORS`); flare-ready diamond |
| station marker | `rgba(130,230,170,.9)` | overlay |
| threat | `rgba(255,80,60,.95)` | overlay: debris closing on the station, tension over the limit, station hit edge |
| grapple target | `rgba(120,225,255,.95)` | overlay: piece the claw would take; tension ring when safe |
| held piece | `rgba(255,220,120,.95)` | overlay: piece on the tether; tension ring in the whip zone; the lesson's "Grapple this" |
| debris | `rgba(225,232,245,.45)` | overlay: every other piece in range |
| mine | `rgba(255,90,220,.95)` | overlay: ion mines and the "Mine: shorts tether" warning; mine glow `#ff3ad0` in the scene |
| flash | `rgba(255,200,150,α≤.22)` | overlay: a short wash on a flare, a mine blast or a whip throw |
| surge edge | `rgba(150,40,200,α≤.22)` | overlay: the heart of the storm |

Meaning never rests on colour alone: mines are a ring with a cross (never brackets), threats get
off-screen arrows, the tension ring fills by length and its meter label changes to "Tether: whip"
and "Tether: snapping", the flare meter label reads "Flare ready", and targets carry words.

### Light and materials

Sun: warm directional light `#fff2dc`, 3.2, with shadows (1024 medium, 2048 high, off on low).
Earthshine: hemisphere `#2a3458` / `#3f78b8`, 1.6; ambient `#505868`, 0.6; cool fill `#9cc4ff`, 0.9.
Furnace: point light `#ff7a2a`, 140 to 640 on a burn. Burst light (one moving point light, range 70):
magenta `#ff50d8` at a mine blast, orange `#ffa050` at the furnace on a flare, gold `#ffd080` at the
claw on a whip throw, decaying in about 0.2 s. Flare beams: additive cylinders, HDR colour (3, 1.5,
0.5), fading over 0.55 s. Bloom 0.6 strength on medium and high.

### Typography

One family, the system UI sans (`system-ui, -apple-system, Segoe UI, sans-serif`), as the kit uses.
The game adds one size of its own: overlay labels at 600 weight, 13px (`src/game/overlay.ts:48`,
`FONT`). Everything else is the kit's scale.

### Spacing

Overlay labels sit on an 18px plate with 5px side padding. Markers keep a 22px margin inside the
free area that `kit.hud.layout()` reports, which `hudroom.ts` insets by a further 8 to 20px. The
flare-ready diamond sits 52px under the aim point, outside the 34 to 41px tension rings.

## Components

- **Title screen (kit):** name TOW, tagline "Grapple the junk. Feed the furnace. Save the station.",
  a three-sentence briefing, the Storm choice (Rough, Calm, Wild) and Play.
- **HUD (kit):** objective by phase (lesson steps; "Burn debris in the furnace to clear the lane: n
  of N"; "Heart of the storm: burn n more to clear the lane"; "The supply ship is docking"); meters
  Station hull, Fuel ("Fuel empty"), Flare charge ("Flare ready") and Tether (only while towing);
  counters Burned, Storm ("Gathering", "Front n", "Heart") and Score; short notices for every event.
- **Actions (kit, named by the game):** Grapple (primary), Sling (secondary), Reel in (jump), Boost
  (dash), Flare (use). On touch these are the kit's five buttons.
- **Overlay (game, `overlay.ts`):** corner brackets on the grapple target, held piece and debris;
  ring-and-cross on mines; a diamond and distance for the furnace; a diamond for the station when
  30 m away or more; edge arrows for the furnace, the station, threats and mines off screen; a
  tension arc and a strain arc around the crosshair; the flare-ready diamond; a dark vignette, a red
  edge when the station is hit or failing, a purple edge in the surge and a warm flash on big events.
- **End screen (kit):** "Lane clear" or "Station lost", one sentence of why (naming the storm
  setting on a loss), and six result lines: time, debris burned, station hits, whip throws, mines
  cleared, flares fired.

## Responsive behaviour

The overlay is laid out again every frame from `kit.hud.layout()` through `hudroom.ts` and clipped
to the free area plus the gap in the top row (`keepClear`), so it never draws over the kit's pieces:

- **wide** (desktop, tablet): markers across the whole free area; edge arrows at its border.
- **upright** (phone up to 600 wide): the kit stacks the meters and counters along the bottom and
  the five action buttons on the right; the markers' room shrinks to the space above them.
- **short** (phone on its side): the counters move into the top row; the markers use the free area
  beside the touch buttons.

The three Storm choices use short labels (Rough, Calm, Wild) so the kit's segmented control fits at
320 wide. Checked in headless Chromium at 320, 390 and 1440 (taste probe) and in play at 1280x720
and 390x844 (see README).

## Motion

Camera shake, the hit flash, the event flash and the overlay's threat and mine pulse are off when the player
asks for reduced motion (`kit.reducedMotion`); the surge edge and flare diamond hold still; the
shield glow on a hit is dimmed.
