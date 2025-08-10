import express, { Request, Response } from 'express';
import consultaRoutes from './routes/consultaRoutes';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/consultas', consultaRoutes);

app.get('/', (req: Request, res: Response) => {
  res.send('API MediScheduler funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});