import { Item } from './Item';

export interface UpdateStrategy {
  update(item: Item): void;
}

export abstract class BaseUpdateStrategy implements UpdateStrategy {
  protected decreaseSellIn(item: Item) {
    item.sellIn -= 1;
  }

  protected increaseQuality(item: Item, amount: number = 1) {
    if (item.quality < 50) {
      item.quality = Math.min(50, item.quality + amount);
    }
  }

  protected decreaseQuality(item: Item, amount: number = 1) {
    if (item.quality > 0) {
      item.quality = Math.max(0, item.quality - amount);
    }
  }

  abstract update(item: Item): void;
}

export class NormalItemStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    this.decreaseSellIn(item);
    const degradation = item.sellIn < 0 ? 2 : 1;
    this.decreaseQuality(item, degradation);
  }
}

export class AgedBrieStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    this.decreaseSellIn(item);
    // El queso "Aged Brie" incrementa su calidad, y lo hace el doble de rápido luego de la fecha de expiración
    const increase = item.sellIn < 0 ? 2 : 1; 
    this.increaseQuality(item, increase);
  }
}

export class SulfurasStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    // Artículo legendario, nunca disminuye su fecha de venta o calidad. La calidad es siempre 80.
    item.quality = 80;
  }
}

export class BackstagePassStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    this.decreaseSellIn(item);
    
    if (item.sellIn < 0) {
      item.quality = 0;
    } else if (item.sellIn < 5) {
      this.increaseQuality(item, 3);
    } else if (item.sellIn < 10) {
      this.increaseQuality(item, 2);
    } else {
      this.increaseQuality(item, 1);
    }
  }
}

export class ConjuredStrategy extends BaseUpdateStrategy {
  update(item: Item): void {
    this.decreaseSellIn(item);
    // Los artículos "Conjured" se degradan el doble de rápido (2 antes de expirar, 4 después)
    const degradation = item.sellIn < 0 ? 4 : 2;
    this.decreaseQuality(item, degradation);
  }
}
