# Desafíos de Arquitectura y Diseño de Software (TypeScript)

Este repositorio contiene la resolución a los 5 desafíos arquitectónicos y de Patrones de Diseño, implementados íntegramente en TypeScript.

## Requisitos Previos
Asegúrate de tener instalado [Node.js](https://nodejs.org/) y npm en tu sistema.
Para ejecutar los proyectos sin necesidad de compilar manualmente los archivos a JavaScript, utilizaremos `ts-node`.

**Instalación Global de ts-node (opcional pero recomendada):**
```bash
npm install -g typescript ts-node
```

Si prefieres ejecutarlo de manera local, asegúrate de haber ejecutado en este directorio:
```bash
npm install
```

---

## Desafío 1: Refactorización Gilded Rose (Patrones Strategy y Factory)
**Ubicación:** `/desafio1-gilded-rose`

### ¿Cómo se resolvió?
Se extrajo la lógica masiva condicional y se encapsuló en el patrón **Strategy** (`UpdateStrategy`). 
Se creó una clase base `BaseUpdateStrategy` con métodos compartidos para proteger los invariantes del sistema (calidad no menor a 0 y no mayor a 50).
Como restricción ineludible, la clase `Item` original no fue modificada. Para asignar la estrategia correcta a cada entidad en tiempo de ejecución, se implementó el patrón **Factory** (`ItemStrategyFactory`), que parsea el nombre del artículo y devuelve la estrategia correspondiente, cumpliendo el principio de *Abierto/Cerrado*.

### Ejecución
```bash
npx ts-node desafio1-gilded-rose/index.ts
```

---

## Desafío 2: Máquina Expendedora (Patrón State y Singleton)
**Ubicación:** `/desafio2-vending-machine`

### ¿Cómo se resolvió?
Para prevenir estados ilegales (como despachar un producto sin dinero o cancelar cuando el artículo ya se entregó), se implementó una Máquina de Estados Finitos usando el patrón **State**. Las clases `IdleState`, `HasMoneyState` y `DispenseState` encapsulan el comportamiento permitido en cada fase temporal.
El componente central `VendingMachine` funciona como un controlador usando el patrón **Singleton**, garantizando un único punto de acceso global y protegiendo el sistema de condiciones de carrera mediante el resguardo seguro del estado del inventario.

### Ejecución
```bash
npx ts-node desafio2-vending-machine/index.ts
```

---

## Desafío 3: Gestión de Estacionamiento (Facade, Factory, Strategy)
**Ubicación:** `/desafio3-parking-lot`

### ¿Cómo se resolvió?
Se estructuró el modelado espacial mediante herencia en los vehículos y espacios. Para garantizar una complejidad algorítmica de **O(1)** en la asignación del espacio más adecuado, el `ParkingManager` emplea estructuras de datos como diccionarios/Mapas segregados por tamaño de vehículo.
Se implementó un patrón **Facade** (`ParkingLotFacade`) para orquestar la delegación entre la emisión de tickets, el hardware y la tarificación.
El motor de facturación utiliza el patrón **Strategy** (`PricingStrategy`) permitiendo escalar de tarifas planas a tarifas por hora o dinámicas. La creación de todo el garaje se centralizó en una **Abstract Factory**.

### Ejecución
```bash
npx ts-node desafio3-parking-lot/index.ts
```

---

## Desafío 4: Sistema Cab Booking / Uber (Observer, FSM, Strategy)
**Ubicación:** `/desafio4-cab-booking`

### ¿Cómo se resolvió?
El sistema distribuido está modelado pensando en alta concurrencia. El corazón de la telemetría en tiempo real se implementó utilizando el patrón **Observer**: el dispositivo del conductor actúa como un Sujeto publicador de sus coordenadas GPS, y la app del pasajero como un Suscriptor reaccionario.
Se definió un estado transaccional estricto para el viaje (`TripState`) a modo de FSM (Máquina de Estados Finitos) garantizando inmutabilidad a través del ciclo vital (Requested -> Assigned -> In Progress -> Completed). Por último, los costos se disocian usando el patrón **Strategy** para permitir dinámicas como el "Surge Pricing" en horas pico.

### Ejecución
```bash
npx ts-node desafio4-cab-booking/index.ts
```

---

## Desafío 5: Arquitectura Inteligente Agentic AI (State, Command, Multi-Agent)
**Ubicación:** `/desafio5-agentic-ai`

### ¿Cómo se resolvió?
Se simuló una arquitectura agentic moderna de Inteligencia Artificial que soporta un comportamiento cognitivo autónomo. El agente mantiene un contexto global gracias a la encapsulación inmanente provista por el patrón **State** (`AgentState` / Memoria Stateful), a diferencia de las llamadas API sin estado tradicionales.
Las interacciones del agente con infraestructuras externas se lograron con el patrón **Command** (herramientas inyectables fuertemente tipadas y validadas). 
Para finalizar, el patrón principal radica en las configuraciones de orquestación (Orchestrators). Se desarrollaron abstracciones para flujos **Secuenciales, Concurrentes, de Handoff (Cadena de Responsabilidad) y Jerárquicos (Supervisor/Worker)**, permitiendo a múltiples nodos interactuar sobre lotes unificados de información de manera asincrónica y delegada.

### Ejecución
```bash
npx ts-node desafio5-agentic-ai/index.ts
```
