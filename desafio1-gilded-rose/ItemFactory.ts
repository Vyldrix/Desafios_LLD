import { Item } from './Item';
import {
  UpdateStrategy,
  NormalItemStrategy,
  AgedBrieStrategy,
  SulfurasStrategy,
  BackstagePassStrategy,
  ConjuredStrategy,
} from './Strategies';

export class ItemStrategyFactory {
  static createStrategy(item: Item): UpdateStrategy {
    const name = item.name.toLowerCase();

    if (name.includes('aged brie')) {
      return new AgedBrieStrategy();
    }
    if (name.includes('sulfuras')) {
      return new SulfurasStrategy();
    }
    if (name.includes('backstage passes')) {
      return new BackstagePassStrategy();
    }
    if (name.includes('conjured')) {
      return new ConjuredStrategy();
    }

    return new NormalItemStrategy();
  }
}
