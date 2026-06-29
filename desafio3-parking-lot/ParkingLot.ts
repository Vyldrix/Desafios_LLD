import { Vehicle, ParkingSpot, VehicleSize, Ticket } from './Entities';
import { ParkingManager } from './ParkingManager';
import { PricingStrategy } from './Pricing';

// Fábrica Abstracta para la Creación del Estacionamiento (simplificada)
export class ParkingLayoutFactory {
  static createLevel(level: number, smalls: number, mediums: number, larges: number): ParkingSpot[] {
    const spots: ParkingSpot[] = [];
    let id = 1;
    for (let i = 0; i < smalls; i++) spots.push(new ParkingSpot(`L${level}-S${id++}`, VehicleSize.SMALL, level));
    for (let i = 0; i < mediums; i++) spots.push(new ParkingSpot(`L${level}-M${id++}`, VehicleSize.MEDIUM, level));
    for (let i = 0; i < larges; i++) spots.push(new ParkingSpot(`L${level}-L${id++}`, VehicleSize.LARGE, level));
    return spots;
  }
}

// Facade (Fachada)
export class ParkingLotFacade {
  private manager: ParkingManager;
  private activeTickets: Map<string, Ticket> = new Map();
  private ticketCounter: number = 1;

  constructor(private pricingStrategy: PricingStrategy) {
    this.manager = new ParkingManager();
  }

  initializeFromConfig(levels: number, spotsPerSizePerLevel: number) {
    for (let i = 1; i <= levels; i++) {
      const spots = ParkingLayoutFactory.createLevel(i, spotsPerSizePerLevel, spotsPerSizePerLevel, spotsPerSizePerLevel);
      spots.forEach(spot => this.manager.addSpot(spot));
    }
  }

  setPricingStrategy(strategy: PricingStrategy) {
    this.pricingStrategy = strategy;
  }

  entry(vehicle: Vehicle): Ticket | null {
    const spot = this.manager.findBestFitSpot(vehicle);
    if (!spot) {
      console.log(`[ACCESO DENEGADO] Estacionamiento Lleno para el vehículo ${vehicle.licensePlate}`);
      return null;
    }

    this.manager.claimSpot(spot);
    const ticket = new Ticket(`TKT-${this.ticketCounter++}`, vehicle, spot);
    this.activeTickets.set(ticket.id, ticket);
    console.log(`[ENTRADA] Vehículo ${vehicle.licensePlate} estacionado en ${spot.id}. Ticket: ${ticket.id}`);
    return ticket;
  }

  exit(ticketId: string): number {
    const ticket = this.activeTickets.get(ticketId);
    if (!ticket) throw new Error("Ticket Inválido");

    ticket.exitTime = new Date(); 
    // Simulamos que pasaron un par de horas para propósitos de prueba
    ticket.exitTime.setHours(ticket.exitTime.getHours() + 2); 

    const fee = this.pricingStrategy.calculateFee(ticket);
    ticket.fee = fee;

    this.manager.freeSpot(ticket.spot);
    this.activeTickets.delete(ticketId);

    console.log(`[SALIDA] Vehículo ${ticket.vehicle.licensePlate} salió de ${ticket.spot.id}. Tarifa: $${fee}`);
    return fee;
  }
}
