import { Inventory, Product } from './Product';
import { VendingMachineState, IdleState, HasMoneyState, DispenseState } from './State';

export class VendingMachine {
  private static instance: VendingMachine;
  
  public idleState: VendingMachineState;
  public hasMoneyState: VendingMachineState;
  public dispenseState: VendingMachineState;

  private currentState: VendingMachineState;
  public inventory: Inventory;
  
  private selectedProduct: Product | null = null;
  private currentBalance: number = 0;

  private constructor() {
    this.inventory = new Inventory();
    this.idleState = new IdleState(this);
    this.hasMoneyState = new HasMoneyState(this);
    this.dispenseState = new DispenseState(this);
    
    this.currentState = this.idleState;
  }

  // Acceso Singleton (Instancia única global)
  public static getInstance(): VendingMachine {
    if (!VendingMachine.instance) {
      VendingMachine.instance = new VendingMachine();
    }
    return VendingMachine.instance;
  }

  // Métodos del Contexto de Estado
  public setState(state: VendingMachineState) {
    this.currentState = state;
  }

  public selectProduct(productId: string) {
    this.currentState.selectProduct(productId);
  }

  public insertMoney(amount: number) {
    this.currentState.insertMoney(amount);
  }

  public dispense() {
    this.currentState.dispense();
  }

  public cancel() {
    this.currentState.cancel();
  }

  // API Interna de la Máquina
  public setSelectedProduct(product: Product) {
    this.selectedProduct = product;
  }

  public getSelectedProduct(): Product | null {
    return this.selectedProduct;
  }

  public addMoney(amount: number) {
    this.currentBalance += amount;
  }

  public getCurrentBalance(): number {
    return this.currentBalance;
  }

  public resetTransaction() {
    this.selectedProduct = null;
    this.currentBalance = 0;
  }
}
