import { Transaction } from '../models/Transaction.model.js';

export async function createTransaction(data) {
  const transaction = new Transaction(data);
  return await transaction.save();
}

export async function getTransactions(filters = {}) {
  const query = {};

  if (filters.type) {
    query.type = filters.type;
  }
  if (filters.category) {
    query.category = filters.category;
  }
  if (filters.startDate || filters.endDate) {
    query.date = {};
    if (filters.startDate) {
      query.date.$gte = new Date(filters.startDate);
    }
    if (filters.endDate) {
      // include end of day for endDate
      const end = new Date(filters.endDate);
      end.setHours(23, 59, 59, 999);
      query.date.$lte = end;
    }
  }

  return await Transaction.find(query).sort({ date: -1 });
}

export async function deleteTransaction(id) {
  return await Transaction.findByIdAndDelete(id);
}
