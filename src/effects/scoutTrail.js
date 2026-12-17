import * as Phaser from 'phaser';

const SPACING = 4;
const WHEEL_OFFSET = 4;
const ALPHA = 0.25;
const GAP_CHANCE = 0.028; // chance per stamp that a gap starts
const GAP_MIN = 4;        // shortest gap, in stamps
const GAP_MAX = 10;       // longest gap, in stamps

export function drawScoutTrail(map, tracks) {
  const random = new Phaser.Math.RandomDataGenerator(['scout']);
  let hidden = 0;
  const trail = map.findObject('objects', (o) => o.name === 'scoutTrack');
  const points = trail.polyline.map((p) => ({ x: trail.x + p.x, y: trail.y + p.y }));

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const heading = Phaser.Math.Angle.Between(a.x, a.y, b.x, b.y);
    const offsetX = -Math.sin(heading) * WHEEL_OFFSET;
    const offsetY = Math.cos(heading) * WHEEL_OFFSET;

    const line = new Phaser.Geom.Line(a.x, a.y, b.x, b.y);
    for (const p of line.getPoints(0, SPACING)) {
      if (hidden > 0) {
        hidden--;
        continue;
      }
      if (random.frac() < GAP_CHANCE) {
        hidden = random.between(GAP_MIN, GAP_MAX);
        continue;
      }
      tracks.stamp(p.x + offsetX, p.y + offsetY, ALPHA);
      tracks.stamp(p.x - offsetX, p.y - offsetY, ALPHA);
    }
  }
}
