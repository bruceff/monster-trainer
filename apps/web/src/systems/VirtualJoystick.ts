import Phaser from 'phaser';

/**
 * Simple virtual joystick for mobile.
 * Appears on touch and stays in the lower-left area.
 */
export class VirtualJoystick {
  private scene: Phaser.Scene;
  private base!: Phaser.GameObjects.Arc;
  private thumb!: Phaser.GameObjects.Arc;
  private baseRadius = 60;
  private thumbRadius = 28;
  private maxDistance = 50;

  private pointerId: number | null = null;
  private active = false;
  private direction = { x: 0, y: 0 };
  private force = 0;

  private originX = 0;
  private originY = 0;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.create();
    this.setupInput();
  }

  private create() {
    // Start hidden / off-screen until first touch
    this.base = this.scene.add.circle(0, 0, this.baseRadius, 0x000000, 0.35);
    this.base.setStrokeStyle(3, 0xffffff, 0.4);
    this.base.setScrollFactor(0);
    this.base.setDepth(2000);
    this.base.setVisible(false);

    this.thumb = this.scene.add.circle(0, 0, this.thumbRadius, 0xffffff, 0.55);
    this.thumb.setScrollFactor(0);
    this.thumb.setDepth(2001);
    this.thumb.setVisible(false);
  }

  private setupInput() {
    this.scene.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      // Only left side of the screen for movement joystick
      if (pointer.x > this.scene.scale.width * 0.55) return;
      if (this.pointerId !== null) return;

      this.pointerId = pointer.id;
      this.active = true;

      this.originX = pointer.x;
      this.originY = pointer.y;

      this.base.setPosition(this.originX, this.originY);
      this.thumb.setPosition(this.originX, this.originY);
      this.base.setVisible(true);
      this.thumb.setVisible(true);
    });

    this.scene.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.active || pointer.id !== this.pointerId) return;

      const dx = pointer.x - this.originX;
      const dy = pointer.y - this.originY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      this.force = Math.min(distance / this.maxDistance, 1);

      if (distance > 0) {
        this.direction.x = dx / distance;
        this.direction.y = dy / distance;
      } else {
        this.direction.x = 0;
        this.direction.y = 0;
      }

      const clampedDist = Math.min(distance, this.maxDistance);
      this.thumb.setPosition(
        this.originX + this.direction.x * clampedDist,
        this.originY + this.direction.y * clampedDist
      );
    });

    const endJoystick = (pointer: Phaser.Input.Pointer) => {
      if (pointer.id !== this.pointerId) return;
      this.reset();
    };

    this.scene.input.on('pointerup', endJoystick);
    this.scene.input.on('pointerupoutside', endJoystick);
  }

  private reset() {
    this.pointerId = null;
    this.active = false;
    this.direction.x = 0;
    this.direction.y = 0;
    this.force = 0;
    this.base.setVisible(false);
    this.thumb.setVisible(false);
  }

  /** Returns normalized direction vector (x, y) and force 0-1 */
  getInput(): { x: number; y: number; force: number } {
    return {
      x: this.direction.x * this.force,
      y: this.direction.y * this.force,
      force: this.force,
    };
  }

  isActive() {
    return this.active;
  }

  destroy() {
    this.base.destroy();
    this.thumb.destroy();
  }
}
