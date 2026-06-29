import { Agent, DatabaseQueryTool } from './Agent';
import { SequentialOrchestrator, ConcurrentOrchestrator, ManagerWorkerOrchestrator } from './Orchestrator';

async function main() {
  const tool = new DatabaseQueryTool();
  
  const agent1 = new Agent("A1", "Investigador", undefined, [tool]);
  const agent2 = new Agent("A2", "Revisor");
  const agent3 = new Agent("A3", "Sintetizador");

  // 1. Secuencial
  const seq = new SequentialOrchestrator();
  await seq.run([agent1, agent2], "Investigar datos del mercado");

  // 2. Concurrente
  const conc = new ConcurrentOrchestrator();
  await conc.run([agent2, agent3], "Analizar este bloque concurrentemente");

  // 3. Gestor-Obrero (Manager-Worker)
  const manager = new Agent("G1", "Supervisor");
  const mw = new ManagerWorkerOrchestrator(manager);
  await mw.run([agent1, agent2, agent3], "Realizar una auditoría de sistema compleja");
}

main().catch(console.error);
