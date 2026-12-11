import { WIDTH, COLORS } from '../constants.js';
import { label } from './label.js';

const LETTERS_PER_SECOND = 30;

export class MessageBox {
  constructor(scene) {
    scene.add.rectangle(WIDTH / 2, 150, 304, 44, COLORS.night).setStrokeStyle(1, COLORS.pale);
    this.text = label(scene, 16, 136, '').setOrigin(0);
    this.message = '';
    this.shown = 0;
  }

  show(message) {
    this.message = message;
    this.shown = 0;
  }

  update(delta) {
    this.shown += LETTERS_PER_SECOND * delta;
    const count = Math.floor(this.shown);
    this.text.setText(this.message.slice(0, count));
  }
}
