import { Router } from 'express';
import { OTAController } from '../controllers/ota.controller';

const router = Router();
const controller = new OTAController();

// OTA channel management
router.get('/channels', controller.getChannels);
router.post('/channels/:provider/connect', controller.connectChannel);
router.post('/channels/:provider/sync', controller.syncChannel);

// Inventory and rate management
router.post('/inventory/update', controller.updateInventory);
router.post('/rates/update', controller.updateRates);

export default router;
