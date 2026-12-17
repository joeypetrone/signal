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
    this.messageBox.show('HOMEBASE', "Scout has not reported in since morning. Last known position: the crater rim. I'll be here to help guide your journey. Please locate Scout and return before dark.");
  }

  update(time, delta) {
    this.messageBox.update(delta / 1000);
  }
}
