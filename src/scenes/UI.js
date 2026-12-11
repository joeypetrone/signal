import * as Phaser from 'phaser';
import { SCENES } from '../constants.js';
import { fitToCanvas } from '../display/camera.js';
import { MessageBox } from '../ui/MessageBox.js';

export class UI extends Phaser.Scene {
  constructor() {
    super(SCENES.UI);
  }

  create() {
    fitToCanvas(this);
    this.messageBox = new MessageBox(this);
    this.messageBox.show('Hello from HOME');
  }

  update(time, delta) {
    this.messageBox.update(delta / 1000);
  }
}
