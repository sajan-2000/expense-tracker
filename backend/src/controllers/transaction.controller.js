import * as transactionService from '../services/transaction.service.js';

export async function createTransaction(req, res, next) {
  try {
    const { type, amount, description, category, date } = req.body || {};
    if (!type || !amount || !description || !category) {
      res.status(400);
      throw new Error('type, amount, description, and category are required');
    }
    const created = await transactionService.createTransaction({
      type,
      amount,
      description,
      category,
      date,
    });
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
}

export async function getTransactions(req, res, next) {
  try {
    const { type, category, startDate, endDate } = req.query || {};
    const results = await transactionService.getTransactions({
      type,
      category,
      startDate,
      endDate,
    });
    res.status(200).json(results);
  } catch (error) {
    next(error);
  }
}

export async function deleteTransaction(req, res, next) {
  try {
    const { id } = req.params;
    if (!id) {
      res.status(400);
      throw new Error('Transaction id is required');
    }
    const deleted = await transactionService.deleteTransaction(id);
    if (!deleted) {
      res.status(404);
      throw new Error('Transaction not found');
    }
    res.status(200).json({ message: 'Transaction deleted', id });
  } catch (error) {
    next(error);
  }
}
