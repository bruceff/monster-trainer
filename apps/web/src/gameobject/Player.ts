import Phaser from 'phaser';

/**
 * Temporary player representation.
 * Will be replaced by proper Albion-style sprite + animations later.
 */
export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    // Create a temporary graphics texture
    const graphics = scene.make.graphics({ x: 0, y: 0 });
    graphics.fillStyle(0x4a90d9, 1);
    graphics.fillCircle(16, 16, 14);
    graphics.fillStyle(0x2c5aa0, 1);
    graphics.fillCircle(16, 12, 8); // head
    graphics.generateTexture('player-temp', 32, 32);
    graphics.destroy();

    super(scene, x, y, 'player-temp');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setOrigin(0.5, 0.8); // Feet closer to bottom for better iso feel
  }
}
