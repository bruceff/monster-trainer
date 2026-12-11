import Phaser from 'phaser';

/**
 * Basic isometric world helper.
 * Tile size and conversion functions inspired by classic isometric layouts
 * (compatible with Albion-style isometric presentation).
 */
export class IsoWorld {
  private scene: Phaser.Scene;
  private tileWidth = 64;
  private tileHeight = 32; // Classic 2:1 iso ratio

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  /** Convert tile coordinates to world (screen) coordinates */
  tileToWorld(tileX: number, tileY: number): { x: number; y: number } {
    const x = (tileX - tileY) * (this.tileWidth / 2);
    const y = (tileX + tileY) * (this.tileHeight / 2);
    return { x, y };
  }

  /** Convert world coordinates back to approximate tile */
  worldToTile(worldX: number, worldY: number): { x: number; y: number } {
    const tileX = (worldX / (this.tileWidth / 2) + worldY / (this.tileHeight / 2)) / 2;
    const tileY = (worldY / (this.tileHeight / 2) - worldX / (this.tileWidth / 2)) / 2;
    return { x: Math.floor(tileX), y: Math.floor(tileY) };
  }

  /** Create a simple ground grid of diamond tiles */
  createGround(width: number, height: number) {
    // Generate a simple diamond tile texture
    const g = this.scene.make.graphics({ x: 0, y: 0 });
    
    // Base grass-like tile
    g.fillStyle(0x3d5c3a, 1);
    g.beginPath();
    g.moveTo(this.tileWidth / 2, 0);
    g.lineTo(this.tileWidth, this.tileHeight / 2);
    g.lineTo(this.tileWidth / 2, this.tileHeight);
    g.lineTo(0, this.tileHeight / 2);
    g.closePath();
    g.fillPath();

    // Subtle border
    g.lineStyle(1, 0x2a4028, 0.6);
    g.strokePath();

    g.generateTexture('iso-tile', this.tileWidth, this.tileHeight);
    g.destroy();

    // Place tiles
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pos = this.tileToWorld(x, y);
        const tile = this.scene.add.image(pos.x, pos.y, 'iso-tile');
        tile.setOrigin(0.5, 0.5);
        tile.setDepth(pos.y - 1000); // Ground below everything
      }
    }

    // Center the camera roughly on the middle of the map
    const center = this.tileToWorld(width / 2, height / 2);
    this.scene.cameras.main.centerOn(center.x, center.y);
  }

  get tileW() {
    return this.tileWidth;
  }

  get tileH() {
    return this.tileHeight;
  }
}
