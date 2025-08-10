import { Request, Response } from 'express';

export const agendarConsulta = (req: Request, res: Response) => {

  const dadosConsulta = req.body;
  res.status(201).json({
    message: 'Consulta agendada com sucesso (simulado)',
    dados: dadosConsulta,
  });
};
