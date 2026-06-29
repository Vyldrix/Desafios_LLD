import { CabBookingService } from './CabBookingService';
import { SurgePricingStrategy } from './Pricing';
import { DriverApp, PassengerApp } from './Observer';

const service = new CabBookingService();

// Los conductores se conectan
const driver1 = new DriverApp("COND-001");
service.registerDriver(driver1);

const passengerApp = new PassengerApp("PAS-A");

// El pasajero solicita un viaje
const trip = service.requestTrip("PAS-A", "Estación Central", "Aeropuerto", new SurgePricingStrategy(1.5));

// El sistema asigna un conductor
service.matchDriver(trip.id, passengerApp);

// El conductor comienza a moverse, la telemetría se dispara
service.startTrip(trip.id);
driver1.updateGpsCoordinates(34.0522, -118.2437);
setTimeout(() => driver1.updateGpsCoordinates(34.0530, -118.2450), 100);
setTimeout(() => driver1.updateGpsCoordinates(34.0540, -118.2460), 200);

// El viaje termina
setTimeout(() => service.completeTrip(trip.id), 300);
