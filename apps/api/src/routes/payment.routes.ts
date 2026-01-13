import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';

const router = Router();
const controller = new PaymentController();

router.post('/create-intent', controller.createPaymentIntent);
router.post('/confirm', controller.confirmPayment);
router.get('/:id', controller.getPayment);
router.post('/refund', controller.refund);

export default router;
