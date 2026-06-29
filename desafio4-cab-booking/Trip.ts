export enum TripState {
  REQUESTED = 'REQUESTED',
  DRIVER_ASSIGNED = 'DRIVER_ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export class Trip {
  public state: TripState = TripState.REQUESTED;
  public driverId: string | null = null;

  constructor(
    public readonly id: string,
    public readonly passengerId: string,
    public readonly origin: string,
    public readonly destination: string
  ) {}

  assignDriver(driverId: string) {
    if (this.state !== TripState.REQUESTED) {
      throw new Error(`No se puede asignar conductor desde el estado ${this.state}`);
    }
    this.driverId = driverId;
    this.state = TripState.DRIVER_ASSIGNED;
  }

  startTrip() {
    if (this.state !== TripState.DRIVER_ASSIGNED) {
      throw new Error(`No se puede iniciar el viaje desde el estado ${this.state}`);
    }
    this.state = TripState.IN_PROGRESS;
  }

  completeTrip() {
    if (this.state !== TripState.IN_PROGRESS) {
      throw new Error(`No se puede completar el viaje desde el estado ${this.state}`);
    }
    this.state = TripState.COMPLETED;
  }

  cancelTrip() {
    if (this.state === TripState.COMPLETED) {
      throw new Error("No se puede cancelar un viaje que ya está completo");
    }
    this.state = TripState.CANCELLED;
  }
}
