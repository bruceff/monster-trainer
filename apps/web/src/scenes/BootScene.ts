import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // Temporary colored rectangles as placeholders until real assets arrive
    // Real Albion-style assets will replace these later
  }

  create() {
    this.scene.start('GameScene');
  }
}
