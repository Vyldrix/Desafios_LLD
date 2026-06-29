import { ParkingLotFacade } from './ParkingLot';
import { DynamicPricingStrategy } from './Pricing';
import { Motorcycle, Car, Truck } from './Entities';

const parkingLot = new ParkingLotFacade(new DynamicPricingStrategy());
// Inicializar con 2 pisos, 2 espacios de cada tamaño por piso
parkingLot.initializeFromConfig(2, 2); 

const bike1 = new Motorcycle("MOTO-123");
const car1 = new Car("AUTO-456");
const truck1 = new Truck("CAMION-789");

// Entradas
const t1 = parkingLot.entry(bike1);
const t2 = parkingLot.entry(car1);
const t3 = parkingLot.entry(truck1);

// Este camión debería caber porque tenemos 2 espacios grandes por piso (4 en total)
const t4 = parkingLot.entry(new Truck("CAMION-999"));

if (t1) {
  // Simulamos la salida
  parkingLot.exit(t1.id);
}
