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
it hits the station. Burn 24 pieces (30 on Severe) to clear the lane for the supply ship; three hits
and the station is lost. This is stage 1 of 3: the world and the core loop, playable from Play to an
end screen. The design is recorded in [DESIGN.md](DESIGN.md).

Controls (the kit maps every device): move with WASD, the touch stick or the left stick (forward
follows where you aim); aim with the mouse, a drag or the right stick. Grapple / release: click or F,
right trigger. Sling (throw where you aim): right-click or G, left trigger. Reel in: hold Space, A.
Boost: Shift, B.

Files: `index.ts` (rules, camera, tether physics, HUD), `world.ts` (planet, station, furnace,
supply lane, storm haze), `tug.ts`, `debris.ts` (four kinds: scrap, panel, hulk, venting tank),
`storm.ts` (spawning and storm fronts), `audio.ts`, `textures.ts`, `particles.ts`, `overlay.ts`,
`hudroom.ts`. `items.json` is the empty list.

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

### Validation (worker-side, recorded as run)

- `npx tsc --noEmit -p .`: exit 0, no errors.
- `npm run build`: succeeds; `dist/index.html`, one CSS and one JS asset, relative URLs.
- Headless Chromium (Playwright, software WebGL), on the built `dist/` at 1280x720, 390x844 (touch) and
  844x390 (touch): the title screen renders with the station, planet and lane lights; Play (started
  from the keyboard) reaches the run with the objective, Station hull and Fuel meters, Burned, Storm
  and Score counters; holding W, pressing F (grapple) and Shift (boost) ran without page errors. No
  console errors and no failed requests; the only warning is from the kit's own renderer setup
  (`PCFSoftShadowMap has been removed`).
- Do-nothing loss: software WebGL ran too slowly for game time to reach the first hit inside four
  wall-clock minutes, so the browser run could not show it. The real `storm.ts` and `debris.ts` code
  was run headless at 60 steps a second with a tug that does nothing: the station is lost at 62 s on
  Standard (hits at 39.8, 42.2, 62.2 s) and at 40 s on Severe, both inside the 120 s limit.
- Not checked in a browser: a full winning run, sound output, controller input and real touch
  gestures. Frame rate on real GPUs was not measured.

### Design review (Better Interface, six domains) and the taste probe

`node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` ran on `dist/`
(Playwright installed outside the repository): 13 of 16 checks pass (render, layout, targets,
contrast, eyebrows, type-sizes, type-faces, glyphs, slogans, repetition, copy-budget, chrome,
motion). The 390 screenshot shows the name TOW, the briefing and Play on the first screen.

Failed, and out of this task's reach because only `src/game` may change:
- casing and tracking: the uppercase, +0.14em labels and buttons are the kit's
  (`src/platform/shell.css:24`, `:28`, `:42`, `:43`).
- share: `index.html` is a protected platform file with the title "Game" and no favicon,
  description, og:title or og:image. The game cannot set them; the publisher's host page owns them.

Domains:
- Accessibility: the kit owns focus, keyboard and touch targets (probe: all targets at least 24px).
  The game honours reduced motion: no shake (`src/game/index.ts:136`), no hit flash or threat pulse
  (`src/game/overlay.ts:61`, `:62`, `:116`), dimmer shield (`src/game/world.ts:349`). Colour is
  backed by shape and words (brackets, arrows, the "Grapple" label).
- Layout: the overlay is placed from `kit.hud.layout()` every frame and clipped to the free area
  (`src/game/overlay.ts:71`, `:74`), so it stays clear of the kit's pieces in all three layouts.
- Writing: plain, specific prompts tied to the action and the device in use (grapple, sling, snap,
  refuel, storm front); the end screen says why the run ended.
- Typography: one family; the game adds one 13px label size (`src/game/overlay.ts:40`).
- Colour: the furnace orange accent ties the menus to the furnace; threats are red, the grapple
  target cyan; labels sit on dark plates for contrast over the scene.
- UI: one main action per state (grapple when free; sling or release when towing), with the target
  bracketed before the press and a tension ring that warns before the tether snaps.

Finding fixed during review: the thruster plume and exhaust bloomed into a blinding blob in front of
the camera on the first play screenshot (`src/game/tug.ts`, `src/game/particles.ts`); plume sizes,
exhaust size and the point size cap were cut. The first view of play now faces the incoming storm
with the planet below.
