import Phaser from 'phaser';
import { Player } from '../gameobjects/Player';
import { IsoWorld } from '../systems/IsoWorld';
import { VirtualJoystick } from '../systems/VirtualJoystick';

export class GameScene extends Phaser.Scene {
  private player!: Player;
  private isoWorld!: IsoWorld;
  private joystick!: VirtualJoystick;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: { [key: string]: Phaser.Input.Keyboard.Key };
  private infoText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // Isometric world
    this.isoWorld = new IsoWorld(this);
    this.isoWorld.createGround(24, 24);

    // Player
    const startX = 12;
    const startY = 12;
    const worldPos = this.isoWorld.tileToWorld(startX, startY);
    this.player = new Player(this, worldPos.x, worldPos.y);
    this.player.setDepth(worldPos.y);

    // Camera
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(1.1);

    // Mobile joystick
    this.joystick = new VirtualJoystick(this);

    // Keyboard (still useful for desktop testing)
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = this.input.keyboard.addKeys('W,A,S,D') as any;
    }

    // UI text (mobile friendly size)
    this.infoText = this.add
      .text(12, 12, 'Monster Trainers\nJoystick (left side) or WASD', {
        fontSize: '15px',
        color: '#ffffff',
        backgroundColor: '#00000099',
        padding: { x: 10, y: 8 },
        fontFamily: 'system-ui, -apple-system, sans-serif',
      })
      .setScrollFactor(0)
      .setDepth(3000)
      .setAlpha(0.9);

    // Hide text after a few seconds on mobile feel
    this.time.delayedCall(5000, () => {
      this.tweens.add({
        targets: this.infoText,
        alpha: 0.35,
        duration: 800,
      });
    });
  }

  update(_time: number, _delta: number) {
    const speed = 160;
    let vx = 0;
    let vy = 0;

    // Joystick (priority on mobile)
    const joy = this.joystick.getInput();
    if (joy.force > 0.08) {
      vx = joy.x;
      vy = joy.y;
    } else if (this.cursors && this.wasd) {
      // Keyboard fallback
      if (this.cursors.left.isDown || this.wasd.A.isDown) vx = -1;
      else if (this.cursors.right.isDown || this.wasd.D.isDown) vx = 1;

      if (this.cursors.up.isDown || this.wasd.W.isDown) vy = -1;
      else if (this.cursors.down.isDown || this.wasd.S.isDown) vy = 1;

      if (vx !== 0 && vy !== 0) {
        vx *= 0.707;
        vy *= 0.707;
      }
    }

    // Convert screen direction → isometric velocity
    const isoVx = (vx - vy) * speed;
    const isoVy = ((vx + vy) * speed) / 2;

    this.player.setVelocity(isoVx, isoVy);
    this.player.setDepth(this.player.y);
  }
}
