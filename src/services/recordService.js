const Record = require('../models/Record');
const AppError = require('../utils/AppError');

const createRecord = async (recordData) => {
  const newRecord = await Record.create(recordData);
  return newRecord;
};

const getRecords = async (query) => {
  const { type, category, startDate, endDate, page = 1, limit = 10, sort = '-date' } = query;
  
  const filter = {};
  if (type) filter.type = type;
  if (category) filter.category = category;
  if (startDate || endDate) {
    filter.date = {};
    if (startDate) filter.date.$gte = new Date(startDate);
    if (endDate) filter.date.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;

  const records = await Record.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit * 1);
    
  const total = await Record.countDocuments(filter);

  return { records, total, page: Number(page), pages: Math.ceil(total / limit) };
};

const getRecordById = async (id) => {
  const record = await Record.findById(id);
  if (!record) {
    throw new AppError('No record found with that ID', 404);
  }
  return record;
};

const updateRecord = async (id, updateData) => {
  const record = await Record.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true
  });
  if (!record) {
    throw new AppError('No record found with that ID', 404);
  }
  return record;
};

const deleteRecord = async (id) => {
  const record = await Record.findByIdAndDelete(id);
  if (!record) {
    throw new AppError('No record found with that ID', 404);
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
};
