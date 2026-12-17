import { COLORS } from '../constants.js';

const ALPHA = 0.5;
const SIZE = 2;

export class Tracks {
  constructor(scene, width, height) {
    this.texture = scene.add.renderTexture(0, 0, width, height).setOrigin(0);
  }

  stamp(x, y, alpha = ALPHA) {
    this.texture.fill(COLORS.groundDark, alpha, Math.round(x - SIZE / 2), Math.round(y - SIZE / 2), SIZE, SIZE);
    this.texture.render();
  }
}
