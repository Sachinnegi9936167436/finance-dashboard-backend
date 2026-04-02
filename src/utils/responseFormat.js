const sendResponse = (res, statusCode, data, message = 'Success') => {
  res.status(statusCode).json({
    status: `${statusCode}`.startsWith('4') || `${statusCode}`.startsWith('5') ? 'fail' : 'success',
    message,
    data
  });
};

module.exports = {
  sendResponse
};
