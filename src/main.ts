import Phaser from 'phaser';
import { WorldScene } from './scenes/World';
import { BottomScene } from './scenes/Bottom';

// Native DS resolution: two 256x192 screens stacked. Integer zoom only (STYLE.md §11).
const W = 256, H = 384;
const zoom = () => Math.max(1, Math.floor(Math.min(innerWidth / W, innerHeight / H)));

const game = new Phaser.Game({
  type: Phaser.AUTO,
  width: W,
  height: H,
  zoom: zoom(),
  pixelArt: true,
  roundPixels: true,
  backgroundColor: '#1a1423',
  physics: { default: 'arcade', arcade: { debug: false } },
  scene: [WorldScene, BottomScene],
});

addEventListener('resize', () => game.scale.setZoom(zoom()));

// debug handle for the smoke test and for AI agents poking at the running game
declare global { interface Window { __game: { game: Phaser.Game; isBooted: boolean; talking?: boolean; player?: { x: number; y: number } } } }
window.__game = { game, isBooted: false };
