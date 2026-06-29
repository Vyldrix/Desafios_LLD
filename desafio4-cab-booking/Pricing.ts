export interface PricingStrategy {
  calculateEstimatedFare(distanceKm: number, timeMinutes: number): number;
}

export class StandardPricingStrategy implements PricingStrategy {
  calculateEstimatedFare(distanceKm: number, timeMinutes: number): number {
    return (distanceKm * 1.5) + (timeMinutes * 0.25) + 2.0; // Base rate
  }
}

export class SurgePricingStrategy implements PricingStrategy {
  constructor(private surgeMultiplier: number) {}

  calculateEstimatedFare(distanceKm: number, timeMinutes: number): number {
    const baseFare = (distanceKm * 1.5) + (timeMinutes * 0.25) + 2.0;
    return baseFare * this.surgeMultiplier;
  }
}
