// Generates placeholder pixel art from the "Sore di Depok" palette (docs/design/STYLE.md).
// Pixel data comes from docs/design/style-preview.html. Run: npm run art
// Writes the font to public/assets/ and new art/*.pxo projects (never overwrites one). Maps live in public/maps/ and are edited in Tiled.
// ponytail: hand-coded placeholder art; a sheet with an art/<name>.pxo is drawn in Pixelorama instead.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';

const PAL = {
  0: '#1a1423', k: '#3b2a2f', b: '#7a3b2e', t: '#b5563a', r: '#d9442b', o: '#f08a3c', y: '#f7c548',
  Y: '#fbe7a1', s: '#8c5a3c', S: '#c68a5e', L: '#e8b98a', h: '#1f4d3a', d: '#2f7a4a', p: '#5ba65a',
  g: '#9ccf6b', l: '#1d4e6b', i: '#2c3e7a', B: '#4f8fd1', c: '#5fe0e6', C: '#c9f4f2', m: '#d4607a',
  u: '#6b4a8f', a: '#4a4a58', A: '#8a8a99', e: '#c8c3bd', K: '#f4ecd8', W: '#fdfaf3', T: '#c9955e', P: '#e2bf86',
};
// names from STYLE.md §4, same order as the palette there
const NAMES = { 0: 'Tinta', k: 'Kopi', b: 'Bata', t: 'Genteng', r: 'Sambal', o: 'Jeruk', y: 'Mangga', Y: 'Pisang',
  s: 'Sawo', S: 'Kulit', L: 'Langsat', h: 'Hutan', d: 'Daun', p: 'Pandan', g: 'Kangkung', l: 'Laut', i: 'Indigo',
  B: 'Langit', c: 'Holo', C: 'Es', m: 'Senja', u: 'Ungu', a: 'Aspal', A: 'Abu', e: 'Semen', K: 'Kertas', W: 'Putih',
  T: 'Tanah', P: 'Pasir' };
const DARK = { p: 'd', g: 'p', d: 'h', h: '0', P: 'T', Y: 'P', T: 's', s: 'b', K: 'e', e: 'A', A: 'a', W: 'K' };

// ---------- framebuffer of palette keys ('.' = transparent) ----------
class FB {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill('.'); }
  put(x, y, c) { if (c !== '.' && x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  key(x, y) { return this.d[y * this.w + x]; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(x + i, y + j, c); }
  shade(x, y) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) { const k = y * this.w + x; this.d[k] = DARK[this.d[k]] || this.d[k]; } }
  shadow(cx, cy, rx, ry) {
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++)
      if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1) this.shade(cx + x, cy + y);
  }
  spr(rows, x, y, flip) {
    rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) this.put(x + (flip ? row.length - 1 - i : i), y + j, row[i]); });
  }
  // RGBA bytes of a region, rows prefixed with `pad` bytes (1 = PNG filter byte)
  rgba(x0 = 0, y0 = 0, w = this.w, h = this.h, pad = 0) {
    const raw = Buffer.alloc((w * 4 + pad) * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = this.key(x0 + x, y0 + y), o = y * (w * 4 + pad) + pad + x * 4;
      if (c === '.') continue;
      const hex = PAL[c];
      raw[o] = parseInt(hex.slice(1, 3), 16); raw[o + 1] = parseInt(hex.slice(3, 5), 16);
      raw[o + 2] = parseInt(hex.slice(5, 7), 16); raw[o + 3] = 255;
    }
    return raw;
  }
  png(path) {
    const raw = this.rgba(0, 0, this.w, this.h, 1);
    const chunk = (type, data) => {
      const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
      const td = Buffer.concat([Buffer.from(type), data]);
      const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
      return Buffer.concat([len, td, crc]);
    };
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(this.w, 0); ihdr.writeUInt32BE(this.h, 4); ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
    writeFileSync(path, Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
    ]));
    console.log('wrote', path, `${this.w}x${this.h}`);
  }
}

// ---------- Pixelorama project (.pxo, format 8 = Pixelorama 1.2): zip of data.json + raw RGBA cels ----------
// One frame per sprite cell, one tag per row. Export profile = rows of `cols`, so
// `npm run sprites` (Pixelorama CLI) exports the same sheet layout the game slices.
function zip(files) { // ponytail: store-only zip, enough for Pixelorama's ZIPReader
  const locals = [], centrals = []; let off = 0;
  for (const [name, data] of Object.entries(files)) {
    const n = Buffer.from(name), h = Buffer.alloc(30), c = Buffer.alloc(46), crc = crc32(data);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(data.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(n.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(data.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(off, 42);
    locals.push(h, n, data); centrals.push(c, n); off += 30 + n.length + data.length;
  }
  const cd = Buffer.concat(centrals), end = Buffer.alloc(22), count = Object.keys(files).length;
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(count, 8); end.writeUInt16LE(count, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat([...locals, cd, end]);
}
function pxo(path, sheet, fw, fh, tags) {
  if (existsSync(path)) return console.log('kept', path, '(hand-edited, delete it to regenerate)');
  const cols = sheet.w / fw, files = {}, frames = [];
  for (let i = 0; i < cols * (sheet.h / fh); i++) {
    files[`image_data/frames/${i + 1}/layer_1`] = sheet.rgba((i % cols) * fw, Math.floor(i / cols) * fh, fw, fh);
    frames.push({ cels: [{ opacity: 1, z_index: 0, offset: '(0, 0)', image_size: `Vector2i(${fw}, ${fh})` }], duration: 1 });
  }
  const f = v => (v / 255).toFixed(4);
  const palette = JSON.stringify({ comment: 'Sore di Depok', width: 8, height: 4, colors: Object.entries(PAL).map(([, hex], index) =>
    ({ index, color: `(${f(parseInt(hex.slice(1, 3), 16))}, ${f(parseInt(hex.slice(3, 5), 16))}, ${f(parseInt(hex.slice(5, 7), 16))}, 1)` })) });
  const data = {
    pxo_version: 8, size_x: fw, size_y: fh, color_mode: 5, fps: 7.5, frames, current_frame: 0, current_layer: 0,
    layers: [{ name: 'sprite', type: 0, visible: true, locked: false, blend_mode: 0, clipping_mask: false, opacity: 1,
      parent: -1, effects: [], new_cels_linked: false }],
    tags: tags.map((name, t, { length }) => { const n = frames.length / length; return { name, color: 'ffffffff', from: t * n + 1, to: t * n + n }; }),
    palettes: [{ 'Sore di Depok': palette }], project_current_palette_name: 'Sore di Depok',
    export_profile: { current_tab: '1', orientation: '1', lines_count: String(cols) }, // SPRITESHEET, ROWS
  };
  mkdirSync('art', { recursive: true });
  writeFileSync(path, zip({ 'data.json': Buffer.from(JSON.stringify(data)), mimetype: Buffer.from('application/x-pixelorama'), ...files }));
  console.log('wrote', path, `${frames.length} frames`);
}

// ---------- 5x7 placeholder font (real game: monogram, CC0) ----------
const FONT = {
  A: '.###.|#...#|#...#|#####|#...#|#...#|#...#', B: '####.|#...#|#...#|####.|#...#|#...#|####.',
  C: '.###.|#...#|#....|#....|#....|#...#|.###.', D: '####.|#...#|#...#|#...#|#...#|#...#|####.',
  E: '#####|#....|#....|####.|#....|#....|#####', F: '#####|#....|#....|####.|#....|#....|#....',
  G: '.###.|#...#|#....|#.###|#...#|#...#|.####', H: '#...#|#...#|#...#|#####|#...#|#...#|#...#',
  I: '###|.#.|.#.|.#.|.#.|.#.|###', J: '..###|...#.|...#.|...#.|#..#.|#..#.|.##..',
  K: '#...#|#..#.|#.#..|##...|#.#..|#..#.|#...#', L: '#....|#....|#....|#....|#....|#....|#####',
  M: '#...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#', N: '#...#|##..#|#.#.#|#..##|#...#|#...#|#...#',
  O: '.###.|#...#|#...#|#...#|#...#|#...#|.###.', P: '####.|#...#|#...#|####.|#....|#....|#....',
  Q: '.###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#', R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#',
  S: '.####|#....|#....|.###.|....#|....#|####.', T: '#####|..#..|..#..|..#..|..#..|..#..|..#..',
  U: '#...#|#...#|#...#|#...#|#...#|#...#|.###.', V: '#...#|#...#|#...#|#...#|#...#|.#.#.|..#..',
  W: '#...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#', X: '#...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#',
  Y: '#...#|#...#|.#.#.|..#..|..#..|..#..|..#..', Z: '#####|....#|...#.|..#..|.#...|#....|#####',
  a: '....|....|.##.|...#|.###|#..#|.###', b: '#...|#...|###.|#..#|#..#|#..#|###.',
  c: '....|....|.##.|#...|#...|#...|.##.', d: '...#|...#|.###|#..#|#..#|#..#|.###',
  e: '....|....|.##.|#..#|####|#...|.##.', f: '..##|.#..|###.|.#..|.#..|.#..|.#..',
  g: '....|....|.###|#..#|#..#|#..#|.###|...#|.##.', h: '#...|#...|###.|#..#|#..#|#..#|#..#',
  i: '#|.|#|#|#|#|#', j: '..#|...|.##|..#|..#|..#|..#|..#|##.',
  k: '#...|#...|#..#|#.#.|##..|#.#.|#..#', l: '#.|#.|#.|#.|#.|#.|.#',
  m: '.....|.....|####.|#.#.#|#.#.#|#.#.#|#.#.#', n: '....|....|###.|#..#|#..#|#..#|#..#',
  o: '....|....|.##.|#..#|#..#|#..#|.##.', p: '....|....|###.|#..#|#..#|#..#|###.|#...|#...',
  q: '....|....|.###|#..#|#..#|#..#|.###|...#|...#', r: '....|....|#.##|##..|#...|#...|#...',
  s: '....|....|.###|#...|.##.|...#|###.', t: '.#..|.#..|###.|.#..|.#..|.#..|..##',
  u: '....|....|#..#|#..#|#..#|#..#|.###', v: '.....|.....|#...#|#...#|.#.#.|.#.#.|..#..',
  w: '.....|.....|#...#|#...#|#.#.#|#.#.#|.#.#.', x: '....|....|#..#|#..#|.##.|#..#|#..#',
  y: '....|....|#..#|#..#|#..#|#..#|.###|...#|.##.', z: '....|....|####|...#|.##.|#...|####',
  0: '.##.|#..#|#.##|##.#|#..#|#..#|.##.', 1: '.#.|##.|.#.|.#.|.#.|.#.|###',
  2: '.##.|#..#|...#|..#.|.#..|#...|####', 3: '###.|...#|...#|.##.|...#|...#|###.',
  4: '#..#|#..#|#..#|####|...#|...#|...#', 5: '####|#...|###.|...#|...#|#..#|.##.',
  6: '.##.|#...|#...|###.|#..#|#..#|.##.', 7: '####|...#|..#.|.#..|.#..|.#..|.#..',
  8: '.##.|#..#|#..#|.##.|#..#|#..#|.##.', 9: '.##.|#..#|#..#|.###|...#|...#|.##.',
  '.': '.|.|.|.|.|.|#', ',': '.|.|.|.|.|.|#|#', ':': '.|.|#|.|.|.|#', '!': '#|#|#|#|#|.|#',
  '?': '.##.|#..#|...#|..#.|.#..|....|.#..', "'": '#|#', '-': '...|...|...|###',
  '/': '...#|..#.|..#.|.#..|.#..|#...|#...', '(': '.#|#.|#.|#.|#.|#.|.#', ')': '#.|.#|.#|.#|.#|.#|#.',
  '>': '#...|.#..|..#.|...#|..#.|.#..|#...', '+': '...|...|.#.|###|.#.',
};
const GL = Object.fromEntries(Object.entries(FONT).map(([k, v]) => [k, v.split('|')]));
function text(fb, x, y, s, c, sh) {
  let cx = x;
  for (const ch of s) {
    if (ch === ' ') { cx += 3; continue; }
    const g = GL[ch];
    if (!g) { cx += 4; continue; }
    for (const pass of sh ? [sh, c] : [c]) {
      const o = pass === c ? 0 : 1;
      g.forEach((row, r) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') fb.put(cx + i + o, y + r + o, pass); });
    }
    cx += g[0].length + 1;
  }
}
function panel(fb, x, y, w, h, o, f) { // rect with 1px cut corners
  fb.rect(x + 1, y, w - 2, 1, o); fb.rect(x + 1, y + h - 1, w - 2, 1, o);
  fb.rect(x, y + 1, 1, h - 2, o); fb.rect(x + w - 1, y + 1, 1, h - 2, o);
  if (f) fb.rect(x + 1, y + 1, w - 2, h - 2, f);
}

// ---------- hero (16x24): down from the preview, up and side drawn to match ----------
const HERO_DOWN = [
  '................', '.....000000.....', '....0kkkkkk0....', '...0kkkakkkk0...', '...0kkkkkkkk0...',
  '...0kkLLLLkk0...', '...0kLLLLLLk0...', '...0L0C00C0L0...', '...0SLLLLLLS0...', '...0SLLSSLLS0...',
  '....0SLLLLS0....', '...00BBSSBB00...', '..0BBBBBBBBBi0..', '..0BoBBBBBBoi0..', '.0iBoBBBBBBoBi0.',
  '.0iBoBBBBBBoBi0.', '.0SiiBBBBBBiiS0.', '.0S0iiiiiiii0S0.', '..00llllllll00..', '...0llllllll0...',
  '...0lll00lll0...', '...0lll00lll0...', '...0WWW00WWW0...', '....000..000....',
];
const LEGS_STEP = ['...0lll00lll0...', '...0lll00WWW0...', '...0WWW0.000....', '....000.........'];
const HERO_UP = HERO_DOWN.slice();
['...0kkkkkkkk0...', '...0kkkkkkkk0...', '...0kkkkkkkk0...', '...0SkkkkkkS0...', '...0SkkkkkkS0...', '....0kkkkkk0....']
  .forEach((r, j) => { HERO_UP[5 + j] = r; });
HERO_UP[13] = '..0BBBBBBBBBi0..'; HERO_UP[14] = '.0iBBBBBBBBBBi0.'; HERO_UP[15] = '.0iBBBBBBBBBBi0.';
const HERO_SIDE = [ // facing right
  '................', '.....000000.....', '....0kkkkkk0....', '...0kkkkkkkk0...', '...0kkkkkkkkk0..',
  '...0kkkkkLLLL0..', '...0kkkLLLLLL0..', '...0kkkLLL0CL0..', '...0kkLLLLLLL0..', '....0kLLLLLLS0..',
  '.....0SLLLLS0...', '....00BBSSB00...', '...0BBBBBBBi0...', '...0BBBBBoBi0...', '...0BBBBBoBi0...',
  '...0BBBBBoBi0...', '...0iBBSSBii0...', '...0ii0SS0ii0...', '....0llllll0....', '....0llllll0....',
  '....0lll0ll0....', '....0lll0ll0....', '....0WWW0WW0....', '.....000.000....',
];
const SIDE_STEP = HERO_SIDE.slice(0, 20).concat(['...0llll0lll0...', '..0llll0.0lll0..', '..0WWW0...0WW0..', '...000.....00...']);
const step = (base, legs) => base.slice(0, 20).concat(legs);

// rows: down, up, left, right; cols: stand, step A, step B
const hero = new FB(48, 96);
const downStep = step(HERO_DOWN, LEGS_STEP), upStep = step(HERO_UP, LEGS_STEP);
const frames = [ // [sprite, flip] x3; step B of down/up = mirrored step A
  [[HERO_DOWN, false], [downStep, false], [downStep, true]],
  [[HERO_UP, false], [upStep, false], [upStep, true]],
  [[HERO_SIDE, true], [SIDE_STEP, true], [SIDE_STEP, true]],
  [[HERO_SIDE, false], [SIDE_STEP, false], [SIDE_STEP, false]],
];
frames.forEach((row, r) => row.forEach(([s, flip], c) => hero.spr(s, c * 16, r * 24, flip)));

// ---------- Edith (12x13): idle, blink ----------
const EDITH = [
  '.....cc.....', '.....00.....', '...000000...', '..0CCCCCC0..', '.0CWCCCCCc0.', '.0C000000c0.',
  'c0C0c00c0c0c', '.0C000000c0.', '.0cCCCCCcl0.', '..0cccccl0..', '...0llll0...', '....0000....', '.....cc.....',
];
const EDITH_BLINK = EDITH.slice(); EDITH_BLINK[6] = 'c0C000000c0c';
const edith = new FB(24, 13);
edith.spr(EDITH, 0, 0); edith.spr(EDITH_BLINK, 12, 0);

// ---------- tiles ----------
function tile(base, marks) {
  const t = Array.from({ length: 16 }, () => base.repeat(16).split(''));
  marks.forEach(([x, y, c]) => { t[y][x] = c; });
  return t.map(r => r.join(''));
}
const tuft = (x, y) => [[x, y, 'g'], [x + 2, y, 'g'], [x + 1, y + 1, 'd']];
const GRASS = [
  tile('p', [].concat(tuft(2, 2), tuft(11, 5), tuft(5, 10), tuft(12, 13))),
  tile('p', [].concat(tuft(8, 2), tuft(1, 12), [[12, 7, 'W'], [11, 8, 'W'], [13, 8, 'W'], [12, 9, 'W'], [12, 8, 'y']])),
  tile('p', [[4, 4, 'g'], [10, 11, 'g'], [13, 2, 'd'], [6, 14, 'd'], [9, 6, 'g']]),
];
const PAVE_A = ['TTTTTTTTTTTTTTTT', 'YYYYYYYTYYYYYYYT', 'PPPPPPPTPPPPPPPT', 'PPPPPPPTPPPPPPPT',
  'TTTTTTTTTTTTTTTT', 'YYYTYYYYYYYTYYYY', 'PPPTPPPPPPPTPPPP', 'PPPTPPPPPPPTPPPP'];
const PAVE = PAVE_A.concat(PAVE_A);
const POT = ['..g..g..', '.gpg.pg.', 'gpdpgpdp', '.dpdpdd.', 'kkkkkkkk', '.kottbk.', '.ktttbk.', '..ktbk..', '..kkkk..'];
const KAWUNG = [
  '................', '......iiii......', '.....iiiiii.....', '.....iillii.....', '.....iiiiii.....', '......iiii......',
  '.iiii......iiii.', 'iilliiBBiiilliii', 'iilliiBBiiilliii', '.iiii......iiii.', '......iiii......', '.....iiiiii.....',
  '.....iillii.....', '.....iiiiii.....', '......iiii......', '................',
].map(r => r.replace(/\./g, 'l'));

// foliage: union of circles, lit from top-left, coloured outline
function blob(fb, ox, oy, C, flowers = []) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  C.forEach(([cx, cy, r]) => { x0 = Math.min(x0, cx - r); y0 = Math.min(y0, cy - r); x1 = Math.max(x1, cx + r); y1 = Math.max(y1, cy + r); });
  const W = x1 - x0 + 1, H = y1 - y0 + 1, own = new Int16Array(W * H).fill(-1);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
    C.forEach(([cx, cy, r], i) => { const dx = x + x0 - cx, dy = y + y0 - cy; if (dx * dx + dy * dy <= r * r + r * 0.8) own[y * W + x] = i; });
  const o = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? -1 : own[y * W + x];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = o(x, y); if (i < 0) continue;
    const [cx, cy, r] = C[i], px = x + x0, py = y + y0;
    const v = -((px - cx) / r * 0.55 + (py - cy) / r * 0.85) + (((ox + px + oy + py) & 1) ? 0.12 : -0.12);
    let c = v > 0.5 ? 'g' : v > -0.05 ? 'p' : v > -0.6 ? 'd' : 'h';
    const n = [o(x - 1, y), o(x + 1, y), o(x, y - 1), o(x, y + 1)];
    if (n.some(k => k < 0)) c = 'h'; else if (n.some(k => k < i)) c = 'd';
    fb.put(ox + px, oy + py, c);
  }
  flowers.forEach(([fx, fy, fc]) => { if (o(fx - x0, fy - y0) >= 0 && fb.key(ox + fx, oy + fy) !== 'h') fb.put(ox + fx, oy + fy, fc); });
}
function tree(fb, ox, oy) {
  fb.shadow(ox + 22, oy + 46, 15, 3);
  for (let y = 0; y < 16; y++) {
    const root = y >= 13, xl = root ? 0 : 1, xr = root ? 7 : 6;
    for (let x = xl; x <= xr; x++) fb.put(ox + 16 + x, oy + 32 + y, (x === xl || x === xr || y === 15) ? 'k' : x === 2 ? 'S' : x >= 5 ? 'b' : 's');
  }
  blob(fb, ox, oy, [[20, 11, 11], [10, 19, 9], [31, 19, 9], [20, 24, 10], [12, 28, 6], [28, 28, 6]]);
}

// tileset 8x3 (index = Tiled gid - 1):
// 0-2 grass, 3 paving, 4 hedge, 8 pot, 5-7/13-15/21-23 tree (3x3)
export const T = { GRASS: [0, 1, 2], PAVE: 3, HEDGE: 4, POT: 8, TREE: [5, 6, 7, 13, 14, 15, 21, 22, 23] };
const tiles = new FB(128, 48);
const at = (n) => [(n % 8) * 16, Math.floor(n / 8) * 16];
GRASS.forEach((g, n) => tiles.spr(g, ...at(n)));
tiles.spr(PAVE, ...at(3));
tiles.spr(GRASS[2], ...at(4));
blob(tiles, 64, 0, [[4, 5, 4], [11, 5, 4], [7, 10, 5]], [[3, 3, 'm'], [10, 4, 'm'], [6, 8, 'W'], [12, 9, 'm']]);
tiles.spr(GRASS[2], ...at(8));
tiles.shadow(8, 30, 4, 1);
tiles.spr(POT, 4, 21);
for (const n of [5, 6, 7, 13, 14, 15, 21, 22, 23]) tiles.spr(GRASS[2], ...at(n));
tree(tiles, 82, 0);

// ---------- bottom screen (256x192) ----------
const bottom = new FB(256, 192);
for (let y = 0; y < 192; y += 16) for (let x = 0; x < 256; x += 16) bottom.spr(KAWUNG, x, y);
bottom.rect(0, 0, 256, 14, '0');
text(bottom, 6, 4, 'SAYYID QUEST', 'K');
text(bottom, 190, 4, 'DEPOK', 'c');
panel(bottom, 16, 36, 224, 92, '0', 'K');
bottom.rect(17, 124, 222, 3, 'e');
text(bottom, 28, 48, 'Bab 1 - Hello, World', 'i');
text(bottom, 28, 66, 'Panah / WASD : jalan', 'a');
text(bottom, 28, 80, 'Shift : lari', 'a');
text(bottom, 28, 94, 'Z / Spasi : ngobrol', 'a');
panel(bottom, 16, 150, 224, 28, '0', 'i');
text(bottom, 28, 161, 'Edith: Sapa orang-orang, gih.', 'C');

// ---------- NPCs (16x24, facing down): palette swaps of the hero and the preview NPC ----------
const NPC_HIJAB = [
  '................', '.....000000.....', '....0mmmmmm0....', '...0mmmmmmmu0...', '...0mmmmmmmu0...',
  '...0mmLLLLmu0...', '...0mLLLLLLu0...', '...0mL0LL0Lu0...', '...0mLLLLLLu0...', '...0mmLSSLmu0...',
  '...0mmmmmmmu0...', '..0mmmmmmmmmu0..', '..0mmmmmmmmmu0..', '.0KmmmmmmmmuuK0.', '.0KKmmmmmmuuKK0.',
  '.0KKKKKKKKKKKe0.', '.0LKKKKKKKKKeL0.', '..00iiiiiiii00..', '...0iyiiiyii0...', '...0iiiyiiiy0...',
  '...0iyiiiyii0...', '...0iiiiiiii0...', '...0kkk00kkk0...', '....000..000....',
];
const swap = (rows, map) => rows.map(r => r.replace(/./g, c => map[c] ?? c));
// frame order = NPC sprite index used in the map's npc objects (property "frame")
const NPCS = [
  swap(NPC_HIJAB, { m: 'u', u: 'i' }),                  // 0 MOTHER
  swap(NPC_HIJAB, { m: 'o', u: 't', i: 'b', y: 'Y' }),  // 1 WARUNG_IBU
  swap(HERO_DOWN, { B: 'r', o: 'Y', i: 'b' }),          // 2 CLASSMATE
  swap(HERO_DOWN, { B: 'A', o: 'e', i: 'a', k: 'e' }),  // 3 LECTURER (grey hair, grey shirt)
  swap(HERO_DOWN, { B: 'd', o: 'y', i: 'h', k: 'p' }),  // 4 OJOL (green jacket + helmet)
];
const npcs = new FB(16 * NPCS.length, 24);
NPCS.forEach((s, n) => npcs.spr(s, n * 16, 0));

// ---------- bitmap font for Phaser (BMFont XML), white glyphs so text can be tinted ----------
const glyphs = Object.entries(GL);
const font = new FB(16 * 8, Math.ceil(glyphs.length / 16) * 10);
const chars = glyphs.map(([ch, rows], n) => {
  const x = (n % 16) * 8, y = Math.floor(n / 16) * 10;
  rows.forEach((row, r) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') font.put(x + i, y + r, 'W'); });
  return `<char id="${ch.codePointAt(0)}" x="${x}" y="${y}" width="${rows[0].length}" height="${rows.length}" xoffset="0" yoffset="0" xadvance="${rows[0].length + 1}" page="0"/>`;
});
chars.push('<char id="32" x="0" y="0" width="0" height="0" xoffset="0" yoffset="0" xadvance="3" page="0"/>');
const fontXml = `<?xml version="1.0"?>
<font><info face="pixel5x7" size="8"/><common lineHeight="11" base="7" scaleW="${font.w}" scaleH="${font.h}" pages="1"/>
<pages><page id="0" file="font.png"/></pages><chars count="${chars.length}">
${chars.join('\n')}
</chars></font>
`;

mkdirSync('public/assets', { recursive: true });
// palette for Pixelorama (Palette > Import), so hand-drawn sprites stay on-palette
writeFileSync('docs/design/sore-di-depok.gpl', 'GIMP Palette\nName: Sore di Depok\nColumns: 8\n#\n' +
  Object.entries(PAL).map(([k, hex]) => [1, 3, 5].map(i => String(parseInt(hex.slice(i, i + 2), 16)).padStart(3)).join(' ') + '\t' + NAMES[k]).join('\n') + '\n');
font.png('public/assets/font.png');
writeFileSync('public/assets/font.xml', fontXml);
// Sprite sheets live in art/*.pxo (Pixelorama); `npm run sprites` exports them to public/assets/.
// Tags split the frames evenly: one tag per animation row, or one per sprite.
pxo('art/hero.pxo', hero, 16, 24, ['down', 'up', 'left', 'right']);
pxo('art/npcs.pxo', npcs, 16, 24, ['mama', 'ibu-warung', 'teman', 'pak-dosen', 'bang-ojol']);
pxo('art/edith.pxo', edith, 12, 13, ['idle', 'blink']);
pxo('art/tiles.pxo', tiles, 128, 48, []); // one canvas: tiles are drawn side by side, not animated
pxo('art/bottom.pxo', bottom, 256, 192, []);
