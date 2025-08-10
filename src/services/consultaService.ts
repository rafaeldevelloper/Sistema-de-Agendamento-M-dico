import { Consulta, StatusConsulta } from '../models/Consulta';
import { Medico } from '../models/Medico';
import { Paciente } from '../models/Paciente';
import { Agenda } from '../models/Agenda';

export class ConsultaService {
  private consultas: Consulta[] = [];
  private medicos: Medico[] = [];
  private pacientes: Paciente[] = [];

  adicionarMedico(medico: Medico) {
    this.medicos.push(medico);
  }

  adicionarPaciente(paciente: Paciente) {
    this.pacientes.push(paciente);
  }

  agendarConsulta(medicoId: string, pacienteId: string, data: Date): Consulta {
    const medico = this.medicos.find((m) => m.id === medicoId);
    if (!medico) throw new Error('Médico não encontrado.');

    if (!medico.podeAgendar(data)) throw new Error('Horário indisponível.');

    const paciente = this.pacientes.find((p) => p.id === pacienteId);
    if (!paciente) throw new Error('Paciente não encontrado.');

    // Evitar conflito de consultas para o mesmo médico no mesmo horário
    const conflito = this.consultas.find(
      (c) =>
        c.medicoId === medicoId &&
        c.data.getTime() === data.getTime() &&
        c.status === StatusConsulta.Agendada
    );
    if (conflito) throw new Error('Consulta já agendada neste horário.');

    const novaConsulta = new Consulta(
      (this.consultas.length + 1).toString(),
      medicoId,
      pacienteId,
      data
    );

    this.consultas.push(novaConsulta);
    medico.agenda.reservarHorario(data);

    return novaConsulta;
  }
}