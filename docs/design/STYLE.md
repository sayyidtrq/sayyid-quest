# Sayyid Quest: Style Guide v1

Status: draft for Sayyid's approval. Preview: `style-preview.html` (open it in a browser) and `style-preview.png`.

Genre reference: the top-down RPG overworld of the DS era (two screens, 16px tiles, chunky outlined sprites, cream text boxes).
That is the only reference. Every tile, sprite, UI frame, icon, name and string is original.
Do not trace, recolour or imitate any Pokemon asset, creature, map, menu layout or font.

Direction name: **"Sore di Depok"**. Warm late-afternoon tropical light, terracotta roofs, green campus trees, bougainvillea,
paving-block paths. Tech accents in holo cyan for Edith and the UI.

---

## 1. Resolution and screens

**Decision: dual-screen, 256x384 native (two 256x192 screens stacked).**

- AGENTS.md defines the game as two screens: top = world/story, bottom = menu/map/journal. Dual-screen is the identity of the project.
- The bottom screen gives the journal, map and skills a permanent home, so the overworld is never covered by menus. Only the dialogue box covers the overworld.
- 256x384 at 2x = 512x768. This fits a 1080p browser window with room for browser chrome.
- The game renders to one 256x384 canvas. The device frame and hinge are page CSS, not game pixels.
- **Layout fallback:** if the viewport is too short for a 2x stacked layout (for example 1366x768 laptops or landscape phones), place the screens side by side (512x192 native, 2x = 1024x384). This is a layout change only. Integer scaling stays.
- Single-screen 256x192 with a fake DS frame was rejected. It would push the journal and map into overlays, and the "two screens" idea would be decoration only.

## 2. Grid and sizes

| Thing | Size | Notes |
|---|---|---|
| Tile | 16x16 | One screen shows 16x12 tiles |
| Hero, NPCs | 16x24 in a 16x32 cell | Feet on the cell bottom. 8px headroom for hats, hair and emotes |
| Edith | 12x13 in a 16x16 cell | Floats 12-16px above the ground. Has her own shadow |
| Big props (trees, houses) | Multiples of 16 | Tree canopy about 40x34. Campus building 8x5 tiles |
| Menu icons | 16x16 | On a 24x24 plate |
| Portraits (optional, later) | 32x32 | Only in the dialogue box, never in the overworld |

Never mix pixel scales. No sprite is drawn at 2x inside a 1x scene.

## 3. Animation

- **4 directions:** down, up, left, right. **3 frames each:** stand, step A, step B. The walk loop is stand > A > stand > B.
- Right can mirror left only if the sprite has no handed details. The hero's backpack straps are symmetric, so mirroring is allowed.
- Walk speed: 1px per frame at 60 fps (16 frames per tile). Run: 2px per frame. Change the walk frame every 8 ticks.
- Edith: 4-step bob offset `0, -1, -2, -1`. One step every 4 ticks at 12 fps. Blink for 2 ticks every 40 ticks. She trails the hero by 1 tile and lags 6 frames.
- UI: the cursor bounces 0-1-2-1px. The "next" arrow in the text box blinks at about 3 Hz.

## 4. Palette: "Sore di Depok" (29 colours)

Use these colours only. Shadows use "one step darker in the same ramp", never alpha blending.

| Key | Name | Hex | Role |
|---|---|---|---|
| `0` | Tinta | `#1a1423` | Character outline, darkest |
| `k` | Kopi | `#3b2a2f` | Hair, wood outline |
| `b` | Bata | `#7a3b2e` | Brick, roof shadow |
| `t` | Genteng | `#b5563a` | Roof tile, terracotta |
| `r` | Sambal | `#d9442b` | Danger, red flowers |
| `o` | Jeruk | `#f08a3c` | Hero accent, cursor, selection |
| `y` | Mangga | `#f7c548` | Gold, warm light |
| `Y` | Pisang | `#fbe7a1` | Path highlight, glow |
| `s` | Sawo | `#8c5a3c` | Wood, skin shadow |
| `S` | Kulit | `#c68a5e` | Skin, wood light |
| `L` | Langsat | `#e8b98a` | Skin highlight |
| `h` | Hutan | `#1f4d3a` | Foliage outline |
| `d` | Daun | `#2f7a4a` | Foliage shadow |
| `p` | Pandan | `#5ba65a` | Grass base |
| `g` | Kangkung | `#9ccf6b` | Grass light |
| `l` | Laut | `#1d4e6b` | Deep teal, denim, UI background |
| `i` | Indigo | `#2c3e7a` | Batik indigo, UI frame |
| `B` | Langit | `#4f8fd1` | Sky, hoodie |
| `c` | Holo | `#5fe0e6` | Edith, tech glow |
| `C` | Es | `#c9f4f2` | Holo light, glass |
| `m` | Senja | `#d4607a` | Bougainvillea, hijab |
| `u` | Ungu | `#6b4a8f` | Dusk shadow |
| `a` | Aspal | `#4a4a58` | Asphalt, secondary UI text |
| `A` | Abu | `#8a8a99` | Concrete shadow |
| `e` | Semen | `#c8c3bd` | Concrete, text shadow |
| `K` | Kertas | `#f4ecd8` | Paper, walls, text box |
| `W` | Putih | `#fdfaf3` | Highlight (not pure white) |
| `T` | Tanah | `#c9955e` | Path mortar, dirt |
| `P` | Pasir | `#e2bf86` | Paving block |

Ramps (dark > light):
- foliage: `h d p g`
- earth/wood: `k b s S L`
- path: `s T P Y`
- tech: `0 l i B c C`
- warm: `b t r o y Y`
- neutral: `0 a A e K W`

Night and rain later: use palette swaps of these ramps. Do not add new colours.

## 5. Outline rules

- **Characters:** full 1px outline in Tinta `#1a1423`. No anti-aliasing on the outline.
- **Environment:** coloured outline in the darkest shade of the material. Foliage uses Hutan. Roof and wood use Kopi. Walls use Aspal. This keeps characters readable against the world.
- **UI panels:** 1px Tinta outline with 1px cut corners. No round corners larger than 1px.
- No pillow shading and no single-pixel orphans. Keep the dither checkerboard 1px and use it only between two adjacent ramp colours.

## 6. Shading rules

- One light: top-left, warm afternoon sun.
- Max 3 tones per material plus the outline (base, shadow, highlight).
- Cast shadows fall down-right, one step darker on the ground ramp. Characters get a 12x4 ellipse under their feet. Edith's shadow is smaller and stays on the ground when she bobs.
- Highlights are small: 1px rims on top-left edges, glass glints as two diagonal pixels.
- Skin: Langsat light, Kulit base, Sawo shadow.

## 7. Font

**monogram** by datagoblin. License: **CC0 1.0** (public domain). Get it from datagoblin.itch.io/monogram.
It is a pixel font with lowercase and Latin-1 coverage, and it is very readable at a 12px line height.
Backup: **Pixel Operator** by Jayvee Enaguas, also CC0.

When you add either font, put it in `assets/fonts/` with its license file. Check the license text at download time.

The preview uses a hand-made 5x7 placeholder bitmap font, so the page has no external files.

Text metrics: cap height 7px, line height 13px, 1px letter spacing, 1px drop shadow in Semen on light boxes.

## 8. Text box

- Position: bottom of the top screen, x 4-251, y 146-189. 2 lines, about 40 characters per line. Indonesian lines run long, so let the writer wrap by hand.
- Frame: Tinta outline > 2px Indigo band > 1px Holo inner line > Kertas fill. Top inner row is Putih, bottom 2 rows are Semen.
- **Name tab:** a small Indigo tab on the top-left edge with the speaker name in Es. Edith's lines use this frame. Other NPCs can use a neutral tab in Kopi.
- "Next" indicator: a blinking Jeruk triangle in the bottom-right.
- Text reveal: typewriter, 2 characters per frame. A press completes the line, and a second press advances.

## 9. Menu style (bottom screen)

- Background: 16x16 **kawung** batik tile (traditional motif, our own pixel version) in Laut and Indigo. Keep it low contrast.
- Status bar (14px): Tinta strip with a Holo underline. Day and time on the left, location and battery on the right.
- Main menu: **2x2 cards** (Journal, Skills, Map, Save), each 116x60. Each card has a Kertas fill, a 2px Tinta drop shadow, a 16px icon on a coloured 24x24 plate, a title, a subtitle and a footer line.
- Selection: 2px Jeruk inner ring and a bouncing Jeruk pointer. This is touch-friendly too: each card is one big tap target.
- Player strip at the bottom: portrait, name, level, day counter, a KOPI (energy) bar in Jeruk and an XP bar in Holo.

## 10. Camera

- Camera follows the hero, centred, and snaps to whole pixels. No sub-pixel camera.
- Clamp at map edges. Small rooms (smaller than 16x12) are centred on a Tinta background.
- Screen transitions: 8-frame fade to Tinta, or a wipe on door entry. No screen shake except for story beats.

## 11. Scaling and rendering

- Render at native resolution into an offscreen canvas, then scale by an **integer** factor only: `floor(min(viewW/256, viewH/384))`, minimum 1. Letterbox the rest in Tinta.
- Nearest-neighbour only: CSS `image-rendering: pixelated`, and `imageSmoothingEnabled = false` on any 2D context that scales.
- Snap all sprite positions to integers before drawing.
- Draw order: ground tiles > ground shadows > props and characters sorted by foot Y > overhead layer (canopy tops, roofs) > UI.

## 12. Characters in the preview

- **Sayyid (hero):** 21-year-old engineering student. Messy dark hair, glasses with a Holo glint, Langit hoodie with orange backpack straps, dark teal jeans, white sneakers.
- **Edith:** small floating holo drone. Es/Holo shell, Tinta visor with two cyan eyes, antenna light, thruster glow. Mostly cyan, so she is always the "tech" colour on screen.
- **NPC (placeholder student):** Senja hijab, cream blouse, indigo batik skirt. A generic placeholder, not a real person.

---

## 13. Drawing in Pixelorama

The PNGs in `public/assets/` are placeholders made by `tools/art.mjs`. A sheet with a project file in `art/`
is drawn by hand in Pixelorama instead; that `.pxo` is its source.

1. **Palette:** each `.pxo` already carries the "Sore di Depok" palette. For a new file, Palette panel > Import >
   `docs/design/sore-di-depok.gpl`. Use only these colours.
2. **Open `art/<name>.pxo`.** One frame per sprite cell, one tag per animation row (hero: `down`, `up`, `left`,
   `right`), so the play button previews the walk cycle. Draw, then **Ctrl+S**. Keep the frame size and count.
3. **`npm run sprites`** exports every `.pxo` to its sheet in `public/assets/` (Pixelorama CLI, headless).
   `npm run dev` hot-reloads. `npm run art` never overwrites an existing `.pxo`.

| File | Frame | Layout |
|---|---|---|
| `art/hero.pxo` -> `hero.png` | 16x24 | rows down, up, left, right; cols stand, step A, step B |
| `npcs.png` | 16x24 | one per NPC: Mama, Ibu Warung, Teman, Pak Dosen, Bang Ojol |
| `edith.png` | 12x13 | idle, blink |
| `tiles.png` | 16x16 | 8 wide; index = Tiled gid - 1 (see top of `tools/art.mjs`) |

Sheets without a `.pxo` yet: ask the engineer to generate one (`pxo()` in `tools/art.mjs`), then add it to
`npm run sprites`.

## Alternative directions (pick one, or keep "Sore di Depok")

1. **"Malam Jakarta":** night-first palette with indigo and teal, neon holo and warung-lamp oranges. Moodier, more "tech office after hours".
2. **"GBA Cerah":** single 240x160 screen, brighter saturated colours, simpler pause-menu UI. Cheaper to build and fits mobile better, but drops the two-screen identity.
3. **"Buku Sketsa":** a limited 6-colour ink-and-paper journal look with one accent colour. Fastest to make art for and very personal, but less "DS".
