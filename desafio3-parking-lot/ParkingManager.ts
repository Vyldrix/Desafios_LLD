import { Vehicle, ParkingSpot, VehicleSize } from './Entities';

export class ParkingManager {
  // Búsquedas de complejidad O(1) usando HashMaps/Sets segmentados por tamaño
  private freeSpots: Map<VehicleSize, Set<ParkingSpot>> = new Map();
  private allSpots: Map<string, ParkingSpot> = new Map();

  constructor() {
    this.freeSpots.set(VehicleSize.SMALL, new Set());
    this.freeSpots.set(VehicleSize.MEDIUM, new Set());
    this.freeSpots.set(VehicleSize.LARGE, new Set());
  }

  addSpot(spot: ParkingSpot) {
    this.allSpots.set(spot.id, spot);
    this.freeSpots.get(spot.size)?.add(spot);
  }

  findBestFitSpot(vehicle: Vehicle): ParkingSpot | null {
    // Lógica: Motos (SMALL) pueden estacionar en SMALL, MEDIUM, LARGE
    // Auto (MEDIUM) puede estacionar en MEDIUM, LARGE
    // Camión (LARGE) sólo puede estacionar en LARGE
    const acceptableSizes = this.getAcceptableSizes(vehicle.size);

    for (const size of acceptableSizes) {
      const spots = this.freeSpots.get(size);
      if (spots && spots.size > 0) {
        // Devuelve el primer disponible mediante extracción O(1)
        const spot = spots.values().next().value;
        if(spot) return spot;
      }
    }
    return null; // Está lleno
  }

  claimSpot(spot: ParkingSpot) {
    spot.claim();
    this.freeSpots.get(spot.size)?.delete(spot);
  }

  freeSpot(spot: ParkingSpot) {
    spot.free();
    this.freeSpots.get(spot.size)?.add(spot);
  }

  private getAcceptableSizes(size: VehicleSize): VehicleSize[] {
    if (size === VehicleSize.SMALL) return [VehicleSize.SMALL, VehicleSize.MEDIUM, VehicleSize.LARGE];
    if (size === VehicleSize.MEDIUM) return [VehicleSize.MEDIUM, VehicleSize.LARGE];
    return [VehicleSize.LARGE];
  }
}
