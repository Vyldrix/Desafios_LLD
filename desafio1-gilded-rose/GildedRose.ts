import { Item } from './Item';
import { ItemStrategyFactory } from './ItemFactory';

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      const strategy = ItemStrategyFactory.createStrategy(item);
      strategy.update(item);
    }
    return this.items;
  }
}
