import express from 'express';
import StatusController from '@routes/api/status-controller.ts';
import v1 from '@routes/api/v1/api.ts';

const router = express.Router();

router.use('/status', StatusController);
router.use('/v1', v1);

export default router;
