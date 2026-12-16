import Phaser from 'phaser';

// Bottom DS screen. M0: a static panel; journal/menu arrive in M1-M2.
export class BottomScene extends Phaser.Scene {
  constructor() { super({ key: 'Bottom', active: true }); } // runs alongside World

  preload() { this.load.image('bottom', 'assets/bottom.png'); }

  create() {
    this.cameras.main.setViewport(0, 192, 256, 192);
    this.add.image(0, 0, 'bottom').setOrigin(0);
  }
}
