export class SpatialGrid {
  constructor(cellSize) {
    if (!Number.isFinite(cellSize) || cellSize <= 0) {
      throw new RangeError('cellSize must be a positive finite number');
    }
    this.cellSize = cellSize;
    this.cells = new Map();
  }

  clear() {
    this.cells.clear();
  }

  insert(item, x, y) {
    const cellX = Math.floor(x / this.cellSize);
    const cellY = Math.floor(y / this.cellSize);
    const key = `${cellX},${cellY}`;
    let bucket = this.cells.get(key);
    if (!bucket) {
      bucket = [];
      this.cells.set(key, bucket);
    }
    bucket.push(item);
  }

  nearby(x, y, radius) {
    const reach = Math.max(0, Number.isFinite(radius) ? radius : 0);
    const minX = Math.floor((x - reach) / this.cellSize);
    const maxX = Math.floor((x + reach) / this.cellSize);
    const minY = Math.floor((y - reach) / this.cellSize);
    const maxY = Math.floor((y + reach) / this.cellSize);
    const result = [];
    const radiusSquared = reach * reach;

    for (let cellY = minY; cellY <= maxY; cellY += 1) {
      for (let cellX = minX; cellX <= maxX; cellX += 1) {
        const bucket = this.cells.get(`${cellX},${cellY}`);
        if (!bucket) continue;
        for (const item of bucket) {
          if (item && Number.isFinite(item.x) && Number.isFinite(item.y)) {
            const dx = item.x - x;
            const dy = item.y - y;
            if (dx * dx + dy * dy <= radiusSquared) result.push(item);
          } else {
            result.push(item);
          }
        }
      }
    }
    return result;
  }
}
