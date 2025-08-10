export class Agenda {
  private horariosDisponiveis: Date[];

  constructor(horarios: Date[]) {
    this.horariosDisponiveis = horarios;
  }

  estaDisponivel(data: Date): boolean {
    return this.horariosDisponiveis.some(
      (h) => h.getTime() === data.getTime()
    );
  }

  reservarHorario(data: Date): void {
    this.horariosDisponiveis = this.horariosDisponiveis.filter(
      (h) => h.getTime() !== data.getTime()
    );
  }
}