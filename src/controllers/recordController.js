const recordService = require('../services/recordService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse } = require('../utils/responseFormat');

const createRecord = catchAsync(async (req, res, next) => {
  // Inject the logged-in user's ID
  const newRecord = await recordService.createRecord({ ...req.body, userId: req.user._id });
  sendResponse(res, 201, { record: newRecord }, 'Record created successfully');
});

const getRecords = catchAsync(async (req, res, next) => {
  const result = await recordService.getRecords(req.query);
  sendResponse(res, 200, result, 'Records retrieved successfully');
});

const getRecord = catchAsync(async (req, res, next) => {
  const record = await recordService.getRecordById(req.params.id);
  sendResponse(res, 200, { record }, 'Record retrieved successfully');
});

const updateRecord = catchAsync(async (req, res, next) => {
  const record = await recordService.updateRecord(req.params.id, req.body);
  sendResponse(res, 200, { record }, 'Record updated successfully');
});

const deleteRecord = catchAsync(async (req, res, next) => {
  await recordService.deleteRecord(req.params.id);
  sendResponse(res, 204, null, 'Record deleted successfully');
});

module.exports = {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord
};
