import { Ticket } from './Entities';

export interface PricingStrategy {
  calculateFee(ticket: Ticket): number;
}

export class FlatRateStrategy implements PricingStrategy {
  calculateFee(ticket: Ticket): number {
    return 10.0; // Tarifa plana de 10 dólares
  }
}

export class HourlyPricingStrategy implements PricingStrategy {
  constructor(private hourlyRate: number = 5.0) {}

  calculateFee(ticket: Ticket): number {
    if (!ticket.exitTime) throw new Error("El vehículo aún no ha salido.");
    const diffMs = ticket.exitTime.getTime() - ticket.entryTime.getTime();
    const hours = Math.ceil(diffMs / (1000 * 60 * 60)); // Redondeo hacia la próxima hora
    
    return hours * this.hourlyRate;
  }
}

export class DynamicPricingStrategy implements PricingStrategy {
  calculateFee(ticket: Ticket): number {
    // Ejemplo: Tarifa base por hora + incremento por alta demanda (surge pricing)
    // En un sistema real, inyectaríamos métricas de demanda.
    const base = new HourlyPricingStrategy(4.0).calculateFee(ticket);
    const surgeMultiplier = 1.5; // Simulamos alta demanda
    return base * surgeMultiplier;
  }
}
