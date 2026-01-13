import { Router } from 'express';
import { RoomController } from '../controllers/room.controller';

const router = Router();
const controller = new RoomController();

router.get('/', controller.getAll);
router.get('/available', controller.getAvailable);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
