const express = require('express');
const router = express.Router();
const TransactionController = require('../controllers/transaction.controller');
const { transactionCreationValidation, transactionIdValidation, validate } = require('../utils/validators');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken); 

router.post('/create', transactionCreationValidation, validate, TransactionController.createTransaction);
router.get('/:id', transactionIdValidation, validate, TransactionController.getTransactionById);
router.post('/pay/:id', transactionIdValidation, validate, TransactionController.payTransaction);
router.delete('/:id', transactionIdValidation, validate, TransactionController.deleteTransaction);

module.exports = router;