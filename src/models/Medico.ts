import { Agenda } from './Agenda';

export class Medico {
  constructor(
    public id: string,
    public nome: string,
    public especialidade: string,
    public agenda: Agenda
  ) {}

  podeAgendar(data: Date): boolean {
    return this.agenda.estaDisponivel(data);
  }
}