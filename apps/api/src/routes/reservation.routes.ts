import { Router } from 'express';
import { ReservationController } from '../controllers/reservation.controller';

const router = Router();
const controller = new ReservationController();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);
router.post('/:id/check-in', controller.checkIn);
router.post('/:id/check-out', controller.checkOut);

export default router;
