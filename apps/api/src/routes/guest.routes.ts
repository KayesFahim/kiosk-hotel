import { Router } from 'express';
import { GuestController } from '../controllers/guest.controller';

const router = Router();
const controller = new GuestController();

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
