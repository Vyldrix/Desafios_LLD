import { Agent } from './Agent';

export abstract class Orchestrator {
  abstract run(agents: Agent[], task: string): Promise<any>;
}

export class SequentialOrchestrator extends Orchestrator {
  async run(agents: Agent[], task: string): Promise<any> {
    console.log("--- Iniciando Orquestación Secuencial ---");
    let currentContext = task;
    for (const agent of agents) {
      currentContext = await agent.think(currentContext);
    }
    return currentContext;
  }
}

export class ConcurrentOrchestrator extends Orchestrator {
  async run(agents: Agent[], task: string): Promise<any> {
    console.log("--- Iniciando Orquestación Concurrente ---");
    const promises = agents.map(agent => agent.think(task));
    const results = await Promise.all(promises);
    return results;
  }
}

export class ManagerWorkerOrchestrator extends Orchestrator {
  constructor(private manager: Agent) {
    super();
  }

  async run(workers: Agent[], task: string): Promise<any> {
    console.log("--- Iniciando Orquestación Jerárquica (Gestor-Obrero) ---");
    const subTasks = await this.manager.think(`Divide esta tarea para ${workers.length} obreros: ${task}`);
    
    // Simulamos la distribución de subtareas
    const promises = workers.map((worker, index) => worker.think(`Subtarea ${index}: ${task}`));
    const results = await Promise.all(promises);

    const finalReport = await this.manager.think(`Sintetizar estos resultados: ${results.join(', ')}`);
    return finalReport;
  }
}

export class HandoffOrchestrator extends Orchestrator {
  async run(agents: Agent[], task: string): Promise<any> {
    console.log("--- Iniciando Orquestación Handoff (Cadena de Responsabilidad) ---");
    // Simulamos Cadena de Responsabilidad
    for (const agent of agents) {
      const result = await agent.think(task);
      if (result.includes("éxito")) {
        console.log(`[Handoff] Agente ${agent.id} se encargó de la tarea.`);
        return result; // La cadena se rompe, la tarea fue manejada
      } else {
        console.log(`[Handoff] Agente ${agent.id} pasa la tarea al siguiente...`);
      }
    }
    return "La tarea no fue manejada por ningún agente.";
  }
}
