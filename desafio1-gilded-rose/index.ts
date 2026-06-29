import { Item } from './Item';
import { GildedRose } from './GildedRose';

console.log('¡HOLA MUNDO!');

const items = [
  new Item('+5 Dexterity Vest', 10, 20),
  new Item('Aged Brie', 2, 0),
  new Item('Elixir of the Mongoose', 5, 7),
  new Item('Sulfuras, Hand of Ragnaros', 0, 80),
  new Item('Sulfuras, Hand of Ragnaros', -1, 80),
  new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
  new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
  new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
  // Nuevo artículo "Conjured" (Conjurado)
  new Item('Conjured Mana Cake', 3, 6),
];

const gildedRose = new GildedRose(items);
const days = 2;

for (let i = 0; i < days; i++) {
  console.log(`\n-------- día ${i} --------`);
  console.log('nombre, días_para_vender (sellIn), calidad');
  items.forEach(item => {
    console.log(`${item.name}, ${item.sellIn}, ${item.quality}`);
  });
  gildedRose.updateQuality();
}
