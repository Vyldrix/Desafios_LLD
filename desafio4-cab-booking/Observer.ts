// Interfaz del Sujeto (Subject)
export interface TelemetrySubject {
  subscribe(observer: LocationObserver): void;
  unsubscribe(observer: LocationObserver): void;
  notifyObservers(lat: number, lng: number): void;
}

// Interfaz del Observador (Observer)
export interface LocationObserver {
  updateLocation(lat: number, lng: number): void;
}

// Sujeto Concreto: Aplicación del Conductor
export class DriverApp implements TelemetrySubject {
  private observers: Set<LocationObserver> = new Set();
  
  constructor(public readonly driverId: string) {}

  subscribe(observer: LocationObserver): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: LocationObserver): void {
    this.observers.delete(observer);
  }

  notifyObservers(lat: number, lng: number): void {
    for (const observer of this.observers) {
      observer.updateLocation(lat, lng);
    }
  }

  // Simula la recepción de actualizaciones de GPS desde el teléfono
  updateGpsCoordinates(lat: number, lng: number) {
    this.notifyObservers(lat, lng);
  }
}

// Observador Concreto: Aplicación del Pasajero mapeando la ubicación
export class PassengerApp implements LocationObserver {
  constructor(public readonly passengerId: string) {}

  updateLocation(lat: number, lng: number): void {
    console.log(`[App Pasajero ${this.passengerId}] Actualización UI: El conductor está en [${lat}, ${lng}]`);
  }
}
