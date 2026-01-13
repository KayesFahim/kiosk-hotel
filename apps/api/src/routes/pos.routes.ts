import { Router } from 'express';
import { POSController } from '../controllers/pos.controller';

const router = Router();
const controller = new POSController();

router.get('/transactions', controller.getTransactions);
router.post('/transactions', controller.createTransaction);
router.get('/settlements', controller.getSettlements);
router.post('/settlements', controller.createSettlement);

export default router;
