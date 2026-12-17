import { WIDTH, COLORS } from '../constants.js';
import { label } from './label.js';

const LETTERS_PER_SECOND = 30;

export class MessageBox {
  constructor(scene) {
    this.frame = scene.add.rectangle(WIDTH / 2, 150, 304, 44, COLORS.night).setStrokeStyle(1, COLORS.pale);
    this.tab = scene.add.rectangle(12, 117, 0, 11, COLORS.night)
      .setStrokeStyle(1, COLORS.pale)
      .setOrigin(0);
    this.speaker = label(scene, 16, 118, '', 8, COLORS.pale).setOrigin(0);
    this.text = label(scene, 16, 136, '').setOrigin(0);
    this.text.setWordWrapWidth(288);
    this.message = '';
    this.shown = 0;
    this.isOpen = false;
    this.setVisible(false);
  }

  show(speaker, message) {
    this.message = this.text.getWrappedText(message).join('\n');
    this.speaker.setText(speaker);
    this.tab.setSize(this.speaker.width + 8, 11);
    this.shown = 0;
    this.isOpen = true;
    this.setVisible(true);
  }

  close() {
    this.isOpen = false;
    this.setVisible(false);
  }

  confirm() {
    if (this.shown < this.message.length) {
      this.shown = this.message.length;
    } else {
      this.close();
    }
  }

  setVisible(visible) {
    this.frame.setVisible(visible);
    this.tab.setVisible(visible);
    this.speaker.setVisible(visible);
    this.text.setVisible(visible);
  }

  update(delta) {
    if (!this.isOpen) return;
    this.shown += LETTERS_PER_SECOND * delta;
    const count = Math.floor(this.shown);
    this.text.setText(this.message.slice(0, count));
  }
}
