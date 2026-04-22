import { Router } from 'express';
import { convertEstimate, createEstimate, listEstimates } from '../controllers/estimateController.js';
const router = Router();
router.get('/', listEstimates);
router.post('/', createEstimate);
router.post('/:id/convert', convertEstimate);
export default router;
