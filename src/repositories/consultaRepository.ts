// src/repositories/consultaRepository.ts
import { Consulta, StatusConsulta } from '../models/Consulta';

export interface IConsultaRepository {
  save(consulta: Consulta): Promise<Consulta>;
  findById(id: string): Promise<Consulta | null>;
  findByMedicoAndDate(medicoId: string, date: Date): Promise<Consulta | null>;
  findByPaciente(pacienteId: string): Promise<Consulta[]>;
  listByDate(date: Date): Promise<Consulta[]>;
  listAll(): Promise<Consulta[]>;
  update(consulta: Consulta): Promise<Consulta>;
  delete(id: string): Promise<void>;
  existsConflict(medicoId: string, date: Date): Promise<boolean>;
}

export class InMemoryConsultaRepository implements IConsultaRepository {
  private storage: Map<string, Consulta> = new Map();

  private generateId(): string {
    return `${Date.now()}${Math.floor(Math.random() * 10000)}`;
  }

  async save(consulta: Consulta): Promise<Consulta> {
    if (!consulta.id) {
      consulta.id = this.generateId();
    }

    const stored = new Consulta(
      consulta.id,
      consulta.medicoId,
      consulta.pacienteId,
      new Date(consulta.data),
      consulta.status ?? StatusConsulta.Agendada
    );

    this.storage.set(stored.id, stored);
    return this.clone(stored);
  }

  async findById(id: string): Promise<Consulta | null> {
    const c = this.storage.get(id);
    return c ? this.clone(c) : null;
  }

  async findByMedicoAndDate(medicoId: string, date: Date): Promise<Consulta | null> {
    for (const c of this.storage.values()) {
      if (
        c.medicoId === medicoId &&
        c.data.getTime() === date.getTime() &&
        c.status === StatusConsulta.Agendada
      ) {
        return this.clone(c);
      }
    }
    return null;
  }

  async findByPaciente(pacienteId: string): Promise<Consulta[]> {
    const res: Consulta[] = [];
    for (const c of this.storage.values()) {
      if (c.pacienteId === pacienteId) res.push(this.clone(c));
    }
    return res;
  }

  async listByDate(date: Date): Promise<Consulta[]> {
    const result: Consulta[] = [];
    for (const c of this.storage.values()) {
      // compara apenas dia/mês/ano
      const sameDay =
        c.data.getFullYear() === date.getFullYear() &&
        c.data.getMonth() === date.getMonth() &&
        c.data.getDate() === date.getDate();

      if (sameDay) result.push(this.clone(c));
    }
    return result;
  }

  async listAll(): Promise<Consulta[]> {
    return Array.from(this.storage.values()).map((c) => this.clone(c));
  }

  async update(consulta: Consulta): Promise<Consulta> {
    if (!this.storage.has(consulta.id)) throw new Error('Consulta não encontrada');
    const stored = new Consulta(
      consulta.id,
      consulta.medicoId,
      consulta.pacienteId,
      new Date(consulta.data),
      consulta.status
    );
    this.storage.set(stored.id, stored);
    return this.clone(stored);
  }

  async delete(id: string): Promise<void> {
    this.storage.delete(id);
  }

  async existsConflict(medicoId: string, date: Date): Promise<boolean> {
    for (const c of this.storage.values()) {
      if (
        c.medicoId === medicoId &&
        c.data.getTime() === date.getTime() &&
        c.status === StatusConsulta.Agendada
      ) {
        return true;
      }
    }
    return false;
  }

  private clone(c: Consulta): Consulta {
    return new Consulta(c.id, c.medicoId, c.pacienteId, new Date(c.data), c.status);
  }
}