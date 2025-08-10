export enum StatusConsulta {
  Agendada = 'Agendada',
  Cancelada = 'Cancelada',
  Realizada = 'Realizada',
}

export class Consulta {
  constructor(
    public id: string,
    public medicoId: string,
    public pacienteId: string,
    public data: Date,
    public status: StatusConsulta = StatusConsulta.Agendada
  ) {}

  cancelar() {
    if (this.status === StatusConsulta.Cancelada) {
      throw new Error('Consulta já está cancelada.');
    }
    this.status = StatusConsulta.Cancelada;
  }
}