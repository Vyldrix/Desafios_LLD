import { VendingMachine } from './VendingMachine';
import { Product } from './Product';

export interface VendingMachineState {
  selectProduct(productId: string): void;
  insertMoney(amount: number): void;
  dispense(): void;
  cancel(): void;
}

export class IdleState implements VendingMachineState {
  constructor(private machine: VendingMachine) {}

  selectProduct(productId: string): void {
    if (this.machine.inventory.hasProduct(productId)) {
      const product = this.machine.inventory.getProduct(productId)!;
      this.machine.setSelectedProduct(product);
      console.log(`Producto ${product.name} seleccionado. Precio: $${product.price}`);
      this.machine.setState(this.machine.hasMoneyState);
    } else {
      console.log('El producto está agotado o es inválido.');
    }
  }

  insertMoney(amount: number): void {
    console.log('Por favor selecciona un producto primero.');
  }

  dispense(): void {
    console.log('Ningún producto ha sido seleccionado.');
  }

  cancel(): void {
    console.log('No hay nada que cancelar.');
  }
}

export class HasMoneyState implements VendingMachineState {
  constructor(private machine: VendingMachine) {}

  selectProduct(productId: string): void {
    console.log('Producto ya seleccionado. Por favor termina la transacción actual o cancela.');
  }

  insertMoney(amount: number): void {
    this.machine.addMoney(amount);
    const product = this.machine.getSelectedProduct();
    if (!product) return;

    console.log(`Ingresó $${amount}. Total acumulado: $${this.machine.getCurrentBalance()}`);
    
    if (this.machine.getCurrentBalance() >= product.price) {
      this.machine.setState(this.machine.dispenseState);
      this.machine.dispense(); // Dispensa automáticamente cuando se alcanza el dinero suficiente
    }
  }

  dispense(): void {
    console.log('Fondos insuficientes para despachar el producto.');
  }

  cancel(): void {
    console.log(`Cancelando transacción. Devolviendo $${this.machine.getCurrentBalance()}`);
    this.machine.resetTransaction();
    this.machine.setState(this.machine.idleState);
  }
}

export class DispenseState implements VendingMachineState {
  constructor(private machine: VendingMachine) {}

  selectProduct(productId: string): void {
    console.log('Actualmente despachando. Por favor espere.');
  }

  insertMoney(amount: number): void {
    console.log('Actualmente despachando. No se puede ingresar dinero.');
  }

  dispense(): void {
    const product = this.machine.getSelectedProduct();
    if (!product) return;

    this.machine.inventory.deductProduct(product.id);
    const change = this.machine.getCurrentBalance() - product.price;
    
    console.log(`Despachando ${product.name}...`);
    if (change > 0) {
      console.log(`Entregando vuelto: $${change}`);
    }

    this.machine.resetTransaction();
    this.machine.setState(this.machine.idleState);
  }

  cancel(): void {
    console.log('No se puede cancelar. El producto ya se está despachando.');
  }
}
