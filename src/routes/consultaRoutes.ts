import { Router } from 'express';
import { agendarConsulta } from '../controllers/consultaController';

const router = Router();

router.post('/agendar', agendarConsulta);

export default router;