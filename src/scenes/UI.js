import * as Phaser from 'phaser';
import { WIDTH, SCENES, COLORS } from '../constants.js';
import { label } from '../ui/label.js';
import { fitToCanvas } from '../display/camera.js';

export class UI extends Phaser.Scene {
  constructor() {
    super(SCENES.UI);
  }

  create() {
    fitToCanvas(this);
    this.add.rectangle(WIDTH / 2, 150, 304, 44, COLORS.night).setStrokeStyle(1, COLORS.pale);
    label(this, 16, 136, 'Hello from HOME').setOrigin(0);
  }
}
