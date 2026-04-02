const dashboardService = require('../services/dashboardService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse } = require('../utils/responseFormat');

const getSummary = catchAsync(async (req, res, next) => {
  const summary = await dashboardService.getSummary();
  sendResponse(res, 200, summary, 'Summary retrieved successfully');
});

const getCategoryBreakdown = catchAsync(async (req, res, next) => {
  const breakdown = await dashboardService.getCategoryBreakdown();
  sendResponse(res, 200, breakdown, 'Category breakdown retrieved successfully');
});

const getTrends = catchAsync(async (req, res, next) => {
  const trends = await dashboardService.getTrends();
  sendResponse(res, 200, { trends }, 'Trends retrieved successfully');
});

const getRecentRecords = catchAsync(async (req, res, next) => {
  const recent = await dashboardService.getRecentRecords();
  sendResponse(res, 200, { recent }, 'Recent records retrieved successfully');
});

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getTrends,
  getRecentRecords
};
