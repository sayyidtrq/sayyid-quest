import Phaser from 'phaser';
import { Dialogue, type Line } from '../Dialogue';
import script from '../data/chapter1.json';

const WALK = 60, RUN = 120; // px/s = 1px and 2px per frame at 60 fps (STYLE.md §3)
const DIRS = ['down', 'up', 'left', 'right'] as const;
type Dir = typeof DIRS[number];

// Top DS screen: the overworld.
export class WorldScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private edith!: Phaser.GameObjects.Sprite;
  private keys!: Record<'up' | 'down' | 'left' | 'right' | 'w' | 'a' | 's' | 'd' | 'shift', Phaser.Input.Keyboard.Key>;
  private facing: Dir = 'down';
  private npcs: Phaser.Physics.Arcade.Image[] = [];
  private dialogue!: Dialogue;

  constructor() { super('World'); }

  preload() {
    this.load.image('tiles', 'assets/tiles.png');
    this.load.tilemapTiledJSON('depok', 'maps/depok.tmj');
    this.load.spritesheet('hero', 'assets/hero.png', { frameWidth: 16, frameHeight: 24 });
    this.load.spritesheet('edith', 'assets/edith.png', { frameWidth: 12, frameHeight: 13 });
    this.load.spritesheet('npcs', 'assets/npcs.png', { frameWidth: 16, frameHeight: 24 });
    this.load.bitmapFont('font', 'assets/font.png', 'assets/font.xml');
    this.load.audio('bgm', 'assets/audio/bgm-depok.mp3');
    this.load.audio('blip', 'assets/audio/blip.mp3');
    this.load.audio('confirm', 'assets/audio/confirm.mp3');
  }

  create() {
    this.cameras.main.setViewport(0, 0, 256, 192);

    const map = this.make.tilemap({ key: 'depok' });
    const tiles = map.addTilesetImage('tiles', 'tiles')!;
    map.createLayer('ground', tiles);
    const solid = map.createLayer('solid', tiles)!;
    solid.setCollisionByExclusion([-1]);

    const spawn = map.findObject('objects', o => o.name === 'spawn');
    this.player = this.physics.add.sprite(spawn?.x ?? 128, spawn?.y ?? 96, 'hero', 0);
    this.player.body!.setSize(10, 6).setOffset(3, 17); // feet only, so the head can overlap things above
    this.physics.add.collider(this.player, solid);

    // NPCs are point objects in the map: name = dialogue key, property "frame" = sprite in npcs.png
    for (const o of map.getObjectLayer('objects')!.objects.filter(o => o.type === 'npc')) {
      const frame = (o.properties as { name: string; value: number }[]).find(p => p.name === 'frame')!.value;
      const npc = this.physics.add.staticImage(o.x!, o.y! - 12, 'npcs', frame).setName(o.name).setDepth(o.y!);
      npc.body.setSize(12, 6).setOffset(2, 18);
      this.npcs.push(npc);
    }
    this.physics.add.collider(this.player, this.npcs);

    DIRS.forEach((dir, r) => {
      const f = (c: number) => ({ key: 'hero', frame: r * 3 + c });
      this.anims.create({ key: `walk-${dir}`, frames: [f(1), f(0), f(2), f(0)], frameRate: 7.5, repeat: -1 });
    });

    this.edith = this.add.sprite(this.player.x - 12, this.player.y - 18, 'edith', 0);
    this.time.addEvent({ delay: 3300, loop: true, callback: () => {
      this.edith.setFrame(1);
      this.time.delayedCall(120, () => this.edith.setFrame(0));
    } });

    const cam = this.cameras.main;
    cam.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    cam.startFollow(this.player, true);
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

    const K = Phaser.Input.Keyboard.KeyCodes;
    this.keys = this.input.keyboard!.addKeys({
      up: K.UP, down: K.DOWN, left: K.LEFT, right: K.RIGHT, w: K.W, a: K.A, s: K.S, d: K.D, shift: K.SHIFT,
    }) as WorldScene['keys'];

    this.dialogue = new Dialogue(this, script.names);
    this.input.keyboard!.on('keydown', (e: KeyboardEvent) => {
      if (['z', 'Z', ' ', 'Enter'].includes(e.key)) this.dialogue.active ? this.dialogue.confirm() : this.talk();
      else if (this.dialogue.active && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) this.dialogue.move(e.key === 'ArrowUp' ? -1 : 1);
    });

    this.sound.play('bgm', { loop: true, volume: 0.35 });
    this.dialogue.run(script.intro);
    window.__game.isBooted = true;
  }

  // talk to the NPC right in front of the hero
  private talk() {
    const [fx, fy] = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0] }[this.facing];
    const x = this.player.x + fx * 14, y = this.player.y + 8 + fy * 14;
    const npc = this.npcs.find(n => Phaser.Math.Distance.Between(x, y, n.x, n.y + 8) < 12);
    if (npc) this.dialogue.run((script as unknown as Record<string, Line[]>)[npc.name]);
  }

  update(time: number, delta: number) {
    this.dialogue.update(delta);
    window.__game.talking = this.dialogue.active;
    const k = this.keys;
    const dx = (k.right.isDown || k.d.isDown ? 1 : 0) - (k.left.isDown || k.a.isDown ? 1 : 0);
    const dy = (k.down.isDown || k.s.isDown ? 1 : 0) - (k.up.isDown || k.w.isDown ? 1 : 0);
    const speed = k.shift.isDown ? RUN : WALK;

    // 4-direction movement: no diagonals, horizontal wins (DS feel)
    const free = !this.dialogue.active; // hero is frozen while talking
    const vx = free ? dx * speed : 0, vy = free && !dx ? dy * speed : 0;
    this.player.setVelocity(vx, vy);

    if (vx || vy) {
      this.facing = vx > 0 ? 'right' : vx < 0 ? 'left' : vy > 0 ? 'down' : 'up';
      this.player.anims.play(`walk-${this.facing}`, true);
      this.player.anims.timeScale = speed / WALK;
    } else {
      this.player.anims.stop();
      this.player.setFrame(DIRS.indexOf(this.facing) * 3);
    }
    this.player.setDepth(this.player.y);

    // Edith trails behind the hero's shoulder and bobs (STYLE.md §3)
    const tx = this.player.x - 12, ty = this.player.y - 18 + [0, -1, -2, -1][Math.floor(time / 333) % 4];
    this.edith.x += (tx - this.edith.x) * 0.1;
    this.edith.y += (ty - this.edith.y) * 0.1;
    this.edith.setDepth(this.player.y + 1);

    window.__game.player = { x: Math.round(this.player.x), y: Math.round(this.player.y) };
  }
}
