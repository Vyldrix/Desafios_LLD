// El Patrón Command para el acceso a las Herramientas
export interface AgentTool {
  name: string;
  execute(params: any): Promise<any>;
}

export class DatabaseQueryTool implements AgentTool {
  name = "ConsultaBaseDeDatos";
  async execute(params: { query: string }): Promise<any> {
    console.log(`[Herramienta: ${this.name}] Ejecutando consulta segura: ${params.query}`);
    return { status: 'éxito', data: [{ id: 1, val: 'datos_simulados' }] };
  }
}

// Patrón State para la Memoria/Estado del Agente
export interface AgentState {
  context: Record<string, any>;
  addMemory(key: string, value: any): void;
  getMemory(): Record<string, any>;
}

export class StatefulMemory implements AgentState {
  context: Record<string, any> = {};

  addMemory(key: string, value: any): void {
    this.context[key] = value;
  }

  getMemory(): Record<string, any> {
    return { ...this.context };
  }
}

export class Agent {
  constructor(
    public readonly id: string,
    public readonly role: string,
    private state: AgentState = new StatefulMemory(),
    private tools: AgentTool[] = []
  ) {}

  async think(prompt: string): Promise<string> {
    console.log(`[Agente ${this.id} | ${this.role}] Pensando sobre: ${prompt}`);
    this.state.addMemory(`pensamiento_${Date.now()}`, prompt);
    
    // Simulamos pensar y potencialmente usar una herramienta
    if (this.tools.length > 0 && prompt.includes("datos")) {
      const tool = this.tools[0];
      const result = await tool.execute({ query: "SELECT * FROM dominio" });
      this.state.addMemory(`resultado_herramienta`, result);
      return `Datos procesados usando ${tool.name}. Resultado: éxito.`;
    }

    return `Analizado: ${prompt}. (Estado preservado).`;
  }

  getState(): AgentState {
    return this.state;
  }
}
