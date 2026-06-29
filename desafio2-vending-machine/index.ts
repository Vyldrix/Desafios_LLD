import { VendingMachine } from './VendingMachine';
import { Product } from './Product';

const machine = VendingMachine.getInstance();

// Configurar el inventario inicial
machine.inventory.addProduct(new Product('p1', 'Cola', 1.50), 10);
machine.inventory.addProduct(new Product('p2', 'Papas Fritas', 2.00), 5);
machine.inventory.addProduct(new Product('p3', 'Caramelo', 1.00), 0); // Fuera de stock

console.log('--- Escenario 1: Compra Exitosa ---');
machine.selectProduct('p1');
machine.insertMoney(1.00);
machine.insertMoney(0.50);

console.log('\n--- Escenario 2: Compra con Vuelto ---');
machine.selectProduct('p2');
machine.insertMoney(5.00);

console.log('\n--- Escenario 3: Cancelar Transacción ---');
machine.selectProduct('p1');
machine.insertMoney(1.00);
machine.cancel();

console.log('\n--- Escenario 4: Fuera de Stock ---');
machine.selectProduct('p3');
