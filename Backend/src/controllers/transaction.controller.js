const TransactionService = require('../services/transaction.service');
const redis = require("../database/redis");
const { getTotalSpent } = require('./user.controller');

class TransactionController {
  static async createTransaction(req, res, next) {
    try {
      const userId = req.user.userId; 
      const { item_id, quantity, description } = req.body;

      const transaction = await TransactionService.createTransaction({ 
        user_id: userId, 
        item_id, 
        quantity, 
        description 
      });

      await redis.xadd(
        'transaction-logs', '*', 
        'userId', userId, 
        'itemId', item_id, 
        'total', transaction.getTotalSpent
      );

      res.status(201).json({
        success: true,
        message: 'Transaction created successfully',
        payload: transaction,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTransactionById(req, res, next) {
    try {
      const { id } = req.params;
      const transaction = await TransactionService.getTransactionById(id);
      
      if (transaction.user_id !== req.user.userId) {
        return res.status(403).json({ success: false, message: 'Unauthorized access to this transaction' });
      }

      res.status(200).json({
        success: true,
        message: 'Transaction retrieved successfully',
        payload: transaction,
      });
    } catch (error) {
      next(error);
    }
  }

  static async payTransaction(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.userId;
      const result = await TransactionService.payTransaction(id, userId);

      res.status(200).json({
        success: true,
        message: 'Payment successful',
        payload: {
          transaction_id: id,
          status: 'paid',
          new_balance: result.newBalance
        },
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteTransaction(req, res, next) {
    try {
      const { id } = req.params;
      await TransactionService.deleteTransaction(id, req.user.userId);

      res.status(200).json({
        success: true,
        message: 'Transaction deleted successfully',
        payload: null,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = TransactionController;