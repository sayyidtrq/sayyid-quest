# STACK — Sayyid Quest

Status: **proposal, waiting for Sayyid's approval**. No code until approved.
Researched 2026-12-15. Versions checked on npm that day.

## TL;DR

- **Engine:** Phaser 4 (4.3.0) + Vite + TypeScript. Maps in Tiled, sprites in Aseprite.
- **Install:** Tiled (free), Aseprite ($19.99) *or* Pixelorama (free). That's it for MVP.
- **AI extras:** official Phaser skills (`npx skills add phaserjs/phaser`), the `webapp-testing` skill, an Aseprite MCP later.
- **Roles in EdithOS:** Engineer = Claude Code, QA/reviewer = Codex, Designer = Gemini (`agy`), Scriptwriter = Claude (Sonnet).

---

## 1. Engine

| | **Phaser 4 + Vite + TS** | Godot 4 | Excalibur 1.0 | Kaplay 3001 |
|---|---|---|---|---|
| AI-friendly (all text) | **Yes**: plain TS, JSON maps | Partly: GDScript yes, but `.tscn`/`.tres` scenes are editor-made and break when AI edits them | Yes | Yes |
| Learning curve (web dev) | **Low**: npm, Vite, TS, browser devtools | High: new editor, new language, node tree | Low | Lowest, but toy-ish for an RPG |
| Tiled support | **Built in** (`load.tilemapTiledJSON`) | Plugin (YATI) or its own TileMap editor | Official plugin | No official loader |
| Pixel-perfect scaling | `pixelArt: true`, `roundPixels`, integer zoom | Very good (viewport stretch + integer scale) | Good | OK |
| Web build size | ~1.2 MB min JS (~350 KB gz) | ~35-40 MB wasm (~9 MB gz). itch.io does not gzip, so players download the large file | ~0.5 MB | ~0.3 MB |
| itch.io | Static `dist/` zip, no headers needed | Works (single-threaded export, default since 4.3) | Static zip | Static zip |
| Examples / AI training data | **Most** of any web engine (Phaser 3 era) | Large, but mostly Godot 3 / mixed | Small | Small |

**Pick: Phaser 4 + Vite + TypeScript.**
- It is the stack Sayyid already knows (npm, TS, browser). The AIs can edit every file, including maps (Tiled JSON).
- Tilemaps, cameras, arcade physics, tweens and input are built in. A top-down RPG needs nothing extra.
- Small static build that uploads to itch.io as a plain zip.
- **Risk:** Phaser 4 has been stable since April 2026, so models know Phaser 3 better. Mostly the same API, but the renderer and some pipelines changed. **Fix:** install the official Phaser skills (section 3). The skills tell the AI about the v4 changes. Fallback: pin Phaser 3.90 if v4 slows us down.
- Godot is the better *engine* but the wrong *fit*. It is editor-first, so the AI can't drive it, and the web build is heavy.

Engine settings to lock in at M0:
- Internal resolution **256x384**, two DS screens of 256x192 stacked. The designer can change this in `docs/design/`.
- `pixelArt: true`, `Scale.FIT` with an integer zoom, CSS `image-rendering: pixelated`.
- Bottom screen = a second Phaser camera/scene (`UI`) in the same canvas. No DOM overlay.

## 2. Apps to install

| App | Cost | Why | When |
|---|---|---|---|
| **Tiled** 1.11+ (mapeditor.org) | Free (donate if you want) | Draw maps; exports `.tmj` JSON that Phaser loads and AI can read/edit | **MVP** |
| **Pixelorama** | Free, open source | **Chosen (2026-12-16)** for final sprites. Export PNG sprite sheets at the sizes in STYLE.md, drop them over `public/assets/*.png` | **MVP** |
| Node 24, VS Code, git, gh | Already installed | — | — |
| Playwright browsers | Free (`npx playwright install chromium`) | Smoke test | M0 |
| **jsfxr** (sfxr.me) | Free, in the browser | Retro sound effects in 2 minutes, no install | Later |
| **BeepBox** (beepbox.co) | Free, in the browser | Chiptune music, exports WAV | Later |
| **butler** (itch.io CLI) | Free | Push builds from the command line or CI | Later (M3+) |

Skip: LibreSprite (Pixelorama is more active), LDtk (fine, but Tiled has the better Phaser support), paid music tools.

## 3. AI tooling (honest)

**Worth it**

| Tool | What for | Verdict |
|---|---|---|
| **Official Phaser skills** (`npx skills add phaserjs/phaser`) | Phaser 4 API docs as skills (scenes, tilemaps, cameras, `v4-new-features`) | **Top pick.** Fixes the v3/v4 knowledge gap. Check the repo before you install it. |
| **`webapp-testing` skill** (Playwright) | Boot the game, screenshot it, read console errors | **Top pick** for QA and the smoke test |
| **Browser MCP** (Claude's built-in browser preview / Playwright MCP for Codex) | Let the AI *look* at the running game | Useful. A canvas has no DOM, so the AI only gets screenshots. We expose `window.__game` debug state so tests can read positions and flags. |
| **superpowers** `writing-plans` + `subagent-driven-development` | Turn each milestone into a plan, then run it | Useful per milestone. Don't plan beyond the next one. |
| **EdithOS memory MCP** | One place for decisions every CLI can read (resolution, palette, approved names) | Useful. Keeps the 3 AIs consistent. |
| **ElevenLabs** connector | `creative_plan_game_assets` for the asset list; sound effects; a voice for the trailer | Useful for **SFX/music drafts**. Images: concept only. |

**Mostly hype for this project**

| Tool | Why not (yet) |
|---|---|
| **AI-generated pixel art** (ElevenLabs, Canva, Gemini image) | The output is "pixel-ish": pixels off the grid, a different palette each time, mixed-up details, characters that don't match between frames. **Fine for mood boards and concepts**; final sprites need hand work in Aseprite, or a strict pipeline (downscale nearest-neighbor, then lock to the palette, then fix by hand). Use free CC0 placeholder tiles (e.g. Kenney "Tiny Town" 16x16) for MVP. |
| **Aseprite MCPs** (diivi/aseprite-mcp, willibrandon/pixel-mcp, rheux/aseprite-mcp) | Real and working: they script Aseprite through Lua. Good for **batch jobs** (resize, recolor to palette, export sheets). Drawing good characters pixel by pixel through an LLM is slow and mediocre. **Later**, after the MVP. |
| **Tiled MCP** | Not needed. `.tmj` is JSON that the AI can read directly. Draw the maps in Tiled yourself; let the AI add object layers (NPCs, triggers). |
| **Phaser Game Agent MCP** (phaser.io) | A hosted service that builds whole games for you, billed per minute. Wrong tool: we want *our* code in *our* repo. |
| **Figma / Canva** | The designer can use them for the itch.io page art and UI mockups. Not for in-game sprites. |
| `fullstack-dev-skills:game-developer` | General advice. Phaser skills are more specific. Optional. |
| `typescript-pro`, `impeccable` | Not needed for the game. `impeccable` maybe for the itch.io page / title screen polish. |

## 4. Roles in EdithOS

**One context file for all three CLIs (verified):**
- **Codex** reads `AGENTS.md` natively: from the repo root down to the folder it runs in, max 32 KiB ([OpenAI docs](https://developers.openai.com/codex/guides/agents-md)).
- **Antigravity (`agy`)** reads `AGENTS.md` and still honors the old `GEMINI.md`; Google recommends `AGENTS.md` ([Flutter docs on agy](https://docs.flutter.dev/ai/antigravity-cli)). Check with `agy inspect`.
- **Claude Code** reads `CLAUDE.md`, which already contains `@AGENTS.md` (an import).
- → **Don't create `GEMINI.md`.** `AGENTS.md` is the single source of truth. Role-specific rules go in sub-folder files (`docs/script/AGENTS.md`, etc.); Codex and agy pick them up when they run in that folder.

**Spaces** (one per role; each has instructions, memory tag, AI, model and folder = repo root):

| Space | AI / model | Why | Writes to |
|---|---|---|---|
| **SQ Script** | Claude Sonnet | Best prose and voice; Sonnet keeps Opus quota for code | `docs/script/`, `src/data/dialogue/*.json` |
| **SQ Design** | Gemini (`agy`) | Strong at reading images (reference screenshots, mockups); uses the Google plan, not Claude's | `docs/design/`, palette, sprite list |
| **SQ Engineer** | Claude Code (Opus to plan, Sonnet to build) | Best agentic coder; has the Phaser + Playwright skills | `src/`, `docs/tech/`, `tests/` |
| **SQ QA** (optional) | Codex | Cheap second opinion: `/diff <branch>` review + run the smoke test; findings go to the Board | Board cards only |

- **Team mode:** "Answer, then merge" (lead = Claude) for story/chapter brainstorming. Don't use Team for code; one engineer per branch avoids conflicts.
- **Memory tags:** `sq-decision` (approved resolution, palette, names), `sq-story`. Approved real names go in memory **and** in `docs/script/`.
- Claude.ai connectors (ElevenLabs, Figma, Canva) live in Claude. Use them from the Design/Script space with Claude when needed, or from claude.ai directly.

## 5. MVP technical plan

```
sayyid-quest/
  AGENTS.md  CLAUDE.md
  docs/{script,design,tech}/
  art/                    # sources: *.aseprite, *.tmx (not shipped)
  public/assets/          # exports: tiles.png, player.png+json, maps/*.tmj, audio/
  src/
    main.ts               # Phaser config (resolution, pixelArt, scenes)
    scenes/Boot.ts        # load assets
    scenes/World.ts       # map, player, NPCs, collisions (top screen)
    scenes/UI.ts          # bottom screen: dialogue box, journal
    dialogue.ts           # read JSON lines, advance on key
    save.ts               # localStorage, key "sayyid-quest:save"
    data/dialogue/*.json  # owned by Scriptwriter
    data/quests.json
  tests/smoke.spec.ts     # the only test
  vite.config.ts          # base: './' (itch.io needs relative paths)
```

| Milestone | Done when |
|---|---|
| **M0 scaffold + walk** | `npm create vite` (TS) + Phaser 4; one Tiled map with collision layer; player walks 4 directions (arrows/WASD) with camera follow; integer pixel scaling; smoke test green |
| **M1 dialogue** | Face an NPC + press Z/Space → typewriter dialogue box on bottom screen, lines from JSON, player frozen while talking |
| **M2 quest + save** | One fetch quest (talk → collect item → return), flags in `quests.json`; save/load to localStorage; journal shows the quest state |
| **M3 itch.io build** | `npm run build` → zip `dist/` → private itch.io page plays in Chrome + Firefox + a phone |

**QA, kept cheap:** one Playwright test.
1. `vite preview`, open the page, wait for `window.__game?.isBooted`.
2. Assert the canvas exists, has a non-zero size, and has no console errors.
3. Screenshot to `test-results/` for a human/AI to look at.
Nothing else until something breaks twice.

## 6. Web first, app later (decided 2026-12-16)

Sayyid wants it to end up as an **app**. The Phaser code stays the same; only the wrapper changes:
- **Desktop (Windows/Mac/Linux):** Tauri. Uses the OS WebView, so the installer is ~10 MB instead of Electron's ~100 MB. Also uploadable to itch.io as a download.
- **Mobile (Android/iOS):** Capacitor wraps the same `dist/`. Needs on-screen D-pad/A button first (touch input milestone).
- The web build stays: it's the fastest way to share a link and to test.
- Not scaffolded yet: wrap after M3, when there is a game worth installing.

## 7. Sound

Generated with the ElevenLabs connector (music `eleven_music_v2_5`, SFX `eleven_text_to_sound_v3`), 4 takes each.
Picked takes live in `public/assets/audio/`; all takes are kept locally in `public/assets/audio/takes/` (gitignored) so a
different take is a file copy. SFX takes are ~0.5 s with tails, so `Dialogue.ts` plays only the first 70 ms of `blip`.

## 8. Publishing

**itch.io (manual, M3):**
1. `npm run build` → `dist/` (with `base: './'`, or assets 404 on itch).
2. Zip the **contents** of `dist/` (`index.html` at zip root).
3. itch.io → Create new project → Kind: **HTML** → upload zip → tick "This file will be played in the browser".
4. Embed: 768x1152 (3x of 256x384), or "click to launch in fullscreen"; enable fullscreen button; mobile-friendly on.
5. Keep it **Draft/Restricted** until Sayyid approves; then Public.
- Limits: ≤1,000 files, ≤200 MB per file, ≤500 MB total. We'll be far below.

**GitHub Actions (optional, after M3):** on push to `main`: `npm ci && npm run build && npx playwright test`; then either deploy `dist/` to GitHub Pages (free preview link, repo is public) or `butler push dist sayyid/sayyid-quest:html5` with a `BUTLER_API_KEY` secret Sayyid adds himself.

---
Sources: [Phaser releases](https://phaser.io/download/stable) · [Phaser skills listing](https://claudemarketplaces.com/skills/phaserjs/phaser) · [Phaser Game Agent MCP](https://phaser.io/news/2026/07/phaser-game-agent-mcp-setup) · [Godot web export](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html) · [itch.io HTML5 docs](https://itch.io/docs/creators/html5) · [Codex AGENTS.md](https://developers.openai.com/codex/guides/agents-md) · [agy context files](https://docs.flutter.dev/ai/antigravity-cli) · [diivi/aseprite-mcp](https://github.com/diivi/aseprite-mcp)
