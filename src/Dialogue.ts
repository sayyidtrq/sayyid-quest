import Phaser from 'phaser';

// A line is "SPEAKER: text", or a choice whose keys are the options and values the lines that follow.
export type Line = string | { choice: Record<string, Line[]> };

const BOX = { x: 4, y: 140, w: 248, h: 48 };
const COLOR = { ink: 0x1a1423, paper: 0xf4ecd8, shade: 0xc8c3bd, indigo: 0x2c3e7a, es: 0xc9f4f2, kopi: 0x3b2a2f };
const CPS = 40; // characters per second for the typewriter
// blip.mp3 is a 0.5 s ElevenLabs take; play only its 70 ms attack so blips don't smear together
const BLIP = { name: 'blip', start: 0.008, duration: 0.07, config: { volume: 0.25 } };

// DS-style text box on the top screen (STYLE.md §8). World routes confirm/arrow keys here while active.
export class Dialogue {
  active = false;
  private box: Phaser.GameObjects.Container;
  private tab: Phaser.GameObjects.Graphics;
  private name: Phaser.GameObjects.BitmapText;
  private body: Phaser.GameObjects.BitmapText;
  private full = '';
  private shown = 0;
  private options: string[] = [];
  private pick = 0;
  private resolve?: (choice: number) => void;

  constructor(private scene: Phaser.Scene, private names: Record<string, string>) {
    const g = scene.add.graphics();
    g.fillStyle(COLOR.ink).fillRect(BOX.x, BOX.y, BOX.w, BOX.h);
    g.fillStyle(COLOR.paper).fillRect(BOX.x + 1, BOX.y + 1, BOX.w - 2, BOX.h - 2);
    g.fillStyle(COLOR.shade).fillRect(BOX.x + 1, BOX.y + BOX.h - 3, BOX.w - 2, 2);
    this.tab = scene.add.graphics();
    this.name = scene.add.bitmapText(BOX.x + 8, BOX.y - 9, 'font', '');
    this.body = scene.add.bitmapText(BOX.x + 7, BOX.y + 6, 'font', '').setTint(COLOR.ink).setMaxWidth(BOX.w - 14);
    this.box = scene.add.container(0, 0, [g, this.tab, this.name, this.body])
      .setScrollFactor(0).setDepth(1e6).setVisible(false);
  }

  async run(lines: Line[]) {
    this.active = true;
    this.box.setVisible(true);
    await this.play(lines);
    this.box.setVisible(false);
    this.active = false;
  }

  private async play(lines: Line[]) {
    for (const line of lines) {
      if (typeof line === 'string') {
        const i = line.indexOf(': ');
        await this.say(line.slice(0, i), line.slice(i + 2));
      } else {
        const keys = Object.keys(line.choice);
        await this.play(line.choice[keys[await this.choose(keys)]]);
      }
    }
  }

  private say(speaker: string, text: string) {
    this.speaker(speaker);
    this.full = text;
    this.shown = 0;
    this.options = [];
    this.body.setText('');
    return new Promise<number>(r => (this.resolve = r));
  }

  private speaker(speaker: string) {
    const edith = speaker === 'EDITH';
    const label = this.names[speaker] ?? speaker;
    this.tab.clear().fillStyle(COLOR.ink).fillRect(BOX.x + 3, BOX.y - 12, label.length * 6 + 10, 13)
      .fillStyle(edith ? COLOR.indigo : COLOR.kopi).fillRect(BOX.x + 4, BOX.y - 11, label.length * 6 + 8, 12);
    this.name.setText(label).setTint(edith ? COLOR.es : COLOR.paper);
  }

  private choose(options: string[]) {
    this.speaker('SAYYID'); // choices are always Sayyid's answer
    this.options = options;
    this.pick = 0;
    this.render();
    return new Promise<number>(r => (this.resolve = r));
  }

  update(delta: number) {
    if (!this.active || this.options.length || this.shown >= this.full.length) return;
    const before = Math.floor(this.shown);
    this.shown = Math.min(this.full.length, this.shown + (CPS * delta) / 1000);
    if (Math.floor(this.shown) !== before) {
      this.body.setText(this.full.slice(0, Math.floor(this.shown)));
      if (before % 3 === 0) this.scene.sound.play('blip', BLIP);
    }
  }

  // first press finishes the line, second press advances (STYLE.md §8)
  confirm() {
    if (!this.options.length && this.shown < this.full.length) {
      this.shown = this.full.length;
      this.body.setText(this.full);
      return;
    }
    this.scene.sound.play('confirm', { volume: 0.4 });
    this.resolve?.(this.pick);
  }

  move(dy: number) {
    if (!this.options.length) return;
    this.pick = (this.pick + dy + this.options.length) % this.options.length;
    this.render();
  }

  private render() {
    this.body.setText(this.options.map((o, i) => (i === this.pick ? '> ' : '  ') + o).join('\n'));
  }
}
