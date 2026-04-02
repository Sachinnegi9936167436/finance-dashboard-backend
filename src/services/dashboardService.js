const Record = require('../models/Record');

const getSummary = async () => {
  const summary = await Record.aggregate([
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' }
      }
    }
  ]);

  let totalIncome = 0;
  let totalExpense = 0;

  summary.forEach(item => {
    if (item._id === 'income') totalIncome = item.total;
    if (item._id === 'expense') totalExpense = item.total;
  });

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense
  };
};

const getCategoryBreakdown = async () => {
  const breakdown = await Record.aggregate([
    {
      $group: {
        _id: { type: '$type', category: '$category' },
        totalAmount: { $sum: '$amount' }
      }
    },
    {
      $group: {
        _id: '$_id.type',
        categories: {
          $push: {
            category: '$_id.category',
            total: '$totalAmount'
          }
        }
      }
    }
  ]);

  const result = {
    income: [],
    expense: []
  };

  breakdown.forEach(item => {
    if (item._id === 'income') result.income = item.categories;
    if (item._id === 'expense') result.expense = item.categories;
  });

  return result;
};

const getTrends = async () => {
  const trends = await Record.aggregate([
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type'
        },
        total: { $sum: '$amount' }
      }
    },
    {
      $sort: { '_id.year': 1, '_id.month': 1 }
    }
  ]);

  return trends.map(t => ({
    year: t._id.year,
    month: t._id.month,
    type: t._id.type,
    total: t.total
  }));
};

const getRecentRecords = async () => {
  const recent = await Record.find().sort('-date').limit(5);
  return recent;
};

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getTrends,
  getRecentRecords
};
