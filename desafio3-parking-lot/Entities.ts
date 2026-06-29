export enum VehicleSize {
  SMALL = 1,
  MEDIUM = 2,
  LARGE = 3,
}

export abstract class Vehicle {
  constructor(public readonly licensePlate: string, public readonly size: VehicleSize) {}
}

export class Motorcycle extends Vehicle {
  constructor(licensePlate: string) {
    super(licensePlate, VehicleSize.SMALL);
  }
}

export class Car extends Vehicle {
  constructor(licensePlate: string) {
    super(licensePlate, VehicleSize.MEDIUM);
  }
}

export class Truck extends Vehicle {
  constructor(licensePlate: string) {
    super(licensePlate, VehicleSize.LARGE);
  }
}

export class ParkingSpot {
  private isAvailable: boolean = true;
  
  constructor(
    public readonly id: string, 
    public readonly size: VehicleSize, 
    public readonly level: number
  ) {}

  getAvailable(): boolean {
    return this.isAvailable;
  }

  claim(): void {
    if (!this.isAvailable) throw new Error("El espacio ya está ocupado.");
    this.isAvailable = false;
  }

  free(): void {
    this.isAvailable = true;
  }
}

export class Ticket {
  public readonly entryTime: Date;
  public exitTime: Date | null = null;
  public fee: number = 0;

  constructor(
    public readonly id: string,
    public readonly vehicle: Vehicle,
    public readonly spot: ParkingSpot
  ) {
    this.entryTime = new Date(); // En la vida real esto vendría de un reloj externo
  }
}
