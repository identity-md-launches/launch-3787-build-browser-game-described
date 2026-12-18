# Tokies game template

A Vite + Three.js starting point for the 3D browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

The sample game is Lamplight: a lamplighter crossing a fogbound ruin at night.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The game is 3D, has a goal that can be won and lost, lasts 3 to 8 minutes, and
  a player who does nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`. TEMPLATE_RULES.md has the list.
- The game is scored for quality on six lines (world, play, feel, sound,
  presentation, fit) and must reach the bar on every one.

## TOW (the game in `src/game`)

TOW: pilot a tug in low orbit, grapple tumbling debris and sling it into the furnace satellite before
it hits the station. Burn the quota (20 Calm, 24 Rough, 30 Wild) to clear the lane for the supply
ship; three station hits and the station is lost. This is stage 2 of 3 (depth). The design,
systems, run structure and tokens are recorded in [DESIGN.md](DESIGN.md).

What stage 2 adds on top of the stage 1 core (tether, fuel, storm, furnace):

- **Ion mines**, a second hazard: they seek the tug, short any tether put on them, blow up on
  contact (fuel drain, tug thrown, tether cut), and are cleared by thrown debris, the flare or the
  furnace. Their blast flings nearby debris and sets off other mines in reach (chain blasts).
- **Whip sling**, a risk-for-reward move: sling while the tension ring is yellow for a faster throw
  worth 1.6x and more flare charge, one step from a snapped tether.
- **Furnace flare** (the Flare action): burns charge it; when full it lances up to three threats
  nearest the station.
- **A designed run**: a one-piece lesson with step-by-step objectives before the storm arms, rising
  fronts and mines, the "heart of the storm" surge at 75% of the quota, then the supply ship docks.
- **Difficulty** on the title screen (Storm: Rough, Calm, Wild): pace, quota, flare charge, mine
  timing and pieces in flight all change.
- Answers in motion and light: flare beams, a moving burst light, view flashes, shake (off with
  reduced motion), particles and a distinct sound for every action and hit.

Controls (the kit maps every device): move with WASD, the touch stick or the left stick (forward
follows where you aim); aim with the mouse, a drag or the right stick. Grapple / release: click or F,
right trigger. Sling (throw where you aim): right-click or G, left trigger. Reel in: hold Space, A.
Boost: Shift, B. Flare: E, X.

Files: `index.ts` (rules, difficulty, lesson, camera, tether physics, flare, HUD), `world.ts`
(planet, station, furnace, supply lane, storm haze), `tug.ts`, `debris.ts` (scrap, panel, hulk,
venting tank, ion mine; blasts), `storm.ts` (arming, spawning, fronts, mines, surge), `audio.ts`,
`textures.ts`, `particles.ts`, `overlay.ts`, `hudroom.ts`. `items.json` is the empty list.

### Install, preview, rebuild

```bash
npm install            # dependencies from package-lock.json
npm run dev            # live development server
npm run build          # production export into dist/ (relative asset URLs, base ./)
npx vite preview       # serve the built dist/ locally
npx tsc --noEmit -p .  # typecheck
```

`dist/` is committed (force-added, since the template's `.gitignore` lists it) so the export can be
served statically as it is. The publisher rebuilds from `src/game` with its own platform files.

### Validation (worker-side, recorded as run on the final source)

- `npx tsc --noEmit -p .`: exit 0, no errors.
- `npm run build`: succeeds; `dist/index.html` with one CSS and one JS asset at `./assets/...`.
- Source rules: a grep over `src/game` for the page globals, banned members, `any`, casts through
  `unknown`, `Object.keys/values/entries/assign`, `for-in`, item calls and `destination` finds only
  `top` as a rectangle field in `hudroom.ts` (unchanged from stage 1) and words in comments.
- Headless simulation (`esbuild` bundle of the real `src/game` code with a stubbed kit, 60 steps a
  second, kept in `test/scratch`, not delivered). A scripted pilot that aims perfectly but ignores
  mines won every setting: Calm 3:54 (0 hits), Rough 3:24 to 3:42 (0 to 2 hits), Wild 4:21 to 4:22
  (1 hit). With a lower flare rate, Wild was lost at 4:12 with 24 of 30 burned, and the rate was then
  raised. A tug that does nothing loses the station at 110 s (Calm), 93 s (Rough) and 83 s (Wild).
  The logs show the lesson steps, storm fronts, the first-mine hint, "Mine cleared", chain blasts,
  ion blasts on the tug, flares, whip throws and the heart-of-the-storm surge.
- Headless Chromium (Playwright, SwiftShader WebGL) on the built `dist/` served under a subpath:
  at 1280x720 the Wild choice was clicked and Play started from the keyboard; W, F (grapple: the
  lesson moved to its tow step), Space, G (sling), Shift and E were pressed. At 390x844 with touch,
  Play was tapped and all five action buttons (Grapple, Sling, Reel in, Boost, Flare) were present and
  tapped. The HUD showed the objective, Station hull, Fuel and Flare charge meters and the Burned
  (0 / 30 on Wild), Storm (Gathering) and Score counters. No console errors and no failed requests.
  The only warning was the kit's renderer setup (`PCFSoftShadowMap has been removed`); an earlier run
  also logged Chrome's autoplay notice before the first gesture.
- Not checked: a full human playthrough in a browser (software WebGL is too slow), sound output by
  ear, a real controller, physical touch devices, and frame rate on real GPUs.

### Design review (Better Interface, six domains) and the taste probe

`node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` ran on the final
`dist/` (Playwright installed outside the repository): 13 of 16 checks pass (render, layout,
targets, contrast, eyebrows, type-sizes, type-faces, glyphs, slogans, repetition, copy-budget,
chrome, motion). The 390 screenshot shows TOW, the tagline, the briefing, the Storm choice and Play
on the first screen.

Finding fixed during review (MEDIUM, layout): with three Storm choices labelled Standard, Calm and
Severe, the probe found "Severe" cut off by 47px at 320 wide in the kit's segmented control. The
labels are now Rough, Calm and Wild (`src/game/index.ts`, `gameDefinition.options`), and the layout
check passes at 320, 390 and 1440.

Failed, and out of this task's reach because only `src/game` may change:
- casing and tracking: the uppercase, +0.14em labels, tagline and buttons are the kit's
  (`src/platform/shell.css`).
- share: `index.html` is a protected platform file with the title "Game" and no favicon,
  description, og:title or og:image. The game cannot set them; the publisher's host page owns them.

Domains:
- Accessibility (Checked, from source and screenshots): the kit owns focus, keyboard and touch
  targets (probe: all targets at least 24px). The game honours reduced motion: no shake
  (`src/game/index.ts:275`), no hit flash, event flash or overlay pulse (`src/game/overlay.ts:70`,
  `:79`, `:148`), still surge edge and flare diamond (`:86`, `:128`). Colour is backed by shape and
  words: mines are a ring and cross, never brackets; meter labels change to "Tether: whip",
  "Tether: snapping", "Fuel empty" and "Flare ready". Not performed: a screen-reader session (the
  play view is a canvas; the kit's HUD text is real text).
- Layout (Checked): the overlay is placed from `kit.hud.layout()` every frame and clipped to the free
  area, so it stays clear of the kit's pieces; the upright phone screenshot shows the five action
  buttons, meters and counters without overlap.
- Writing (Checked): objectives name the next step and the control for the device in use; every
  new thing is introduced in one plain sentence when it first appears; the end screen says why.
- Typography (Checked): one family; the game adds one 13px label size (`src/game/overlay.ts:48`).
- Colours (Checked): furnace orange accent; threats red, the grapple target cyan, mines magenta;
  labels sit on dark plates. Contrast of overlay labels over the moving 3D scene was not measured.
- UI (Checked): one main action per state; the target is marked before the press; the tension ring
  warns before a snap; the flare-ready diamond and meter tell when the flare can fire.

Completion: complete for the stated scope, with the limitations listed above.
