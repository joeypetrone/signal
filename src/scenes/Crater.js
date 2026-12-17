import * as Phaser from 'phaser';
import { SCENES, ASSETS, COLORS } from '../constants.js';
import { enableSceneJump } from '../debug/sceneJump.js';
import { Actions } from '../input/Actions.js';
import { Dot } from '../actors/Dot.js';
import { Tracks } from '../effects/Tracks.js';
import { fitToCanvas, followSnapped } from '../display/camera.js';
import { LOGS } from '../data/logs.js';
import { drawScoutTrail } from '../effects/scoutTrail.js';

export class Crater extends Phaser.Scene {
  constructor() {
    super(SCENES.CRATER);
  }

  create() {
    const map = this.make.tilemap({ key: ASSETS.MAP });
    const tiles = map.addTilesetImage('crater', ASSETS.TILESET);
    map.createLayer('ground', tiles);
    const tracks = new Tracks(this, map.widthInPixels, map.heightInPixels);
    drawScoutTrail(map, tracks);
    this.walls = map.createLayer('walls', tiles);
    this.walls.setCollisionByProperty({ collides: true });

    if (import.meta.env.DEV) {
      const graphics = this.add.graphics();
      this.walls.renderDebug(graphics, {
        tileColor: null,
        collidingTileColor: new Phaser.Display.Color(89, 146, 0, 140),
        faceColor: new Phaser.Display.Color(91, 179, 0)
      });
    }

    this.actions = new Actions(this);

    const dotStart = map.findObject('objects', o => o.name === 'dotStart');
    this.dot = new Dot(this, dotStart.x, dotStart.y, tracks);
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    fitToCanvas(this);
    followSnapped(this, this.dot.rect);
    this.physics.add.collider(this.dot.rect, this.walls);

    this.scene.launch(SCENES.UI);
    this.ui = this.scene.get(SCENES.UI);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.scene.stop(SCENES.UI));

    enableSceneJump(this);
    this.addLogs(map);
  }

  addLogs(map) {
    const read = new Set();
    const points = map.filterObjects('objects', (o) => o.name.startsWith('log'));

    for (const point of points) {
      const marker = this.add.rectangle(point.x, point.y, 4, 4, COLORS.dot);

      const zone = this.add.zone(point.x, point.y, 16, 16);
      this.physics.add.existing(zone, true);

      this.physics.add.overlap(this.dot.rect, zone, () => {
        if (read.has(point.name)) return;
        read.add(point.name);
        marker.setFillStyle(COLORS.pale);
        this.ui.messageBox.show('SCOUT', LOGS[point.name]);
      });
    }
  }

  update(time, delta) {
    this.actions.update();
    const boxOpen = this.ui.messageBox?.isOpen;
    const move = boxOpen ? Phaser.Math.Vector2.ZERO : this.actions.move;
    this.dot.update(move, delta / 1000);
  }
}
