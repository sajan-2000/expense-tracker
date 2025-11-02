import { Router } from 'express';
import transactionRoutes from './transaction.routes.js';

const apiRouter = Router();

apiRouter.use('/transactions', transactionRoutes);

export default apiRouter;
