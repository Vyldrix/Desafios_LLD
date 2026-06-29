import { Trip, TripState } from './Trip';
import { DriverApp, PassengerApp } from './Observer';
import { PricingStrategy, StandardPricingStrategy } from './Pricing';

export class CabBookingService {
  private trips: Map<string, Trip> = new Map();
  private activeDrivers: Map<string, DriverApp> = new Map();

  registerDriver(driverApp: DriverApp) {
    this.activeDrivers.set(driverApp.driverId, driverApp);
  }

  requestTrip(passengerId: string, origin: string, destination: string, pricingStrategy: PricingStrategy = new StandardPricingStrategy()): Trip {
    const tripId = `VIAJE-${Date.now()}`;
    const trip = new Trip(tripId, passengerId, origin, destination);
    this.trips.set(tripId, trip);
    
    // Simulamos la estimación de tarifa
    const estimatedFare = pricingStrategy.calculateEstimatedFare(10, 15);
    console.log(`[Servicio] Viaje ${tripId} solicitado. Tarifa Estimada: $${estimatedFare.toFixed(2)}`);
    
    return trip;
  }

  matchDriver(tripId: string, passengerApp: PassengerApp) {
    const trip = this.trips.get(tripId);
    if (!trip) throw new Error("Viaje no encontrado");

    // En un sistema real, esto involucra Indexación Geo-Espacial (ej. S2 Geometry, H3)
    // Nosotros solo elegimos el primer conductor disponible a modo de simulación
    const driverId = Array.from(this.activeDrivers.keys())[0];
    if (!driverId) {
       console.log("No hay conductores disponibles.");
       return;
    }

    const driverApp = this.activeDrivers.get(driverId)!;
    trip.assignDriver(driverId);
    
    // Conectamos la telemetría
    driverApp.subscribe(passengerApp);
    console.log(`[Servicio] Conductor ${driverId} asignado al Viaje ${tripId}`);
  }

  startTrip(tripId: string) {
    const trip = this.trips.get(tripId);
    trip?.startTrip();
    console.log(`[Servicio] Viaje ${tripId} iniciado.`);
  }

  completeTrip(tripId: string) {
    const trip = this.trips.get(tripId);
    trip?.completeTrip();
    
    // Desconectamos la telemetría
    if (trip?.driverId) {
      const driver = this.activeDrivers.get(trip?.driverId);
      // En la vida real mantendríamos una referencia al observador del pasajero para desuscribirlo limpiamente
    }
    console.log(`[Servicio] Viaje ${tripId} completado.`);
  }
}
