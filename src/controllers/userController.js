const userService = require('../services/userService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse } = require('../utils/responseFormat');

const getUsers = catchAsync(async (req, res, next) => {
  const users = await userService.getAllUsers();
  sendResponse(res, 200, { count: users.length, users }, 'Users retrieved successfully');
});

const updateUser = catchAsync(async (req, res, next) => {
  const user = await userService.updateUser(req.params.id, req.body);
  sendResponse(res, 200, { user }, 'User updated successfully');
});

module.exports = {
  getUsers,
  updateUser
};
