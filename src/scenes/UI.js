import * as Phaser from 'phaser';
import { SCENES, ACTIONS } from '../constants.js';
import { fitToCanvas } from '../display/camera.js';
import { MessageBox } from '../ui/MessageBox.js';
import { Actions } from '../input/Actions.js';

export class UI extends Phaser.Scene {
  constructor() {
    super(SCENES.UI);
  }

  create() {
    fitToCanvas(this);
    this.messageBox = new MessageBox(this);
    this.messageBox.show('HOMEBASE', "Scout has not reported in since sunset yesterday. Last known position: the crater rim. I'll be here to help guide your journey. Please locate Scout and return before dark.");
    this.actions = new Actions(this);
  }

  update(time, delta) {
    this.actions.update();
    if (this.messageBox.isOpen && this.actions.justPressed(ACTIONS.CONFIRM)) {
      this.messageBox.confirm();
    }
    this.messageBox.update(delta / 1000);
  }
}
