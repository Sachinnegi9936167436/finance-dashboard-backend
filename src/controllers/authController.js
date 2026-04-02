const authService = require('../services/authService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse } = require('../utils/responseFormat');

const register = catchAsync(async (req, res, next) => {
  const { user, token } = await authService.registerUser(req.body);
  sendResponse(res, 201, { user, token }, 'User registered successfully');
});

const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const { user, token } = await authService.loginUser(email, password);
  sendResponse(res, 200, { user, token }, 'User logged in successfully');
});

module.exports = {
  register,
  login
};
