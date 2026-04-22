import { Router } from 'express';
import { createInvoice, invoicePdf, listInvoices, markInvoicePaid } from '../controllers/invoiceController.js';
const router = Router();
router.get('/', listInvoices);
router.post('/', createInvoice);
router.patch('/:id/pay', markInvoicePaid);
router.get('/:id/pdf', invoicePdf);
export default router;
