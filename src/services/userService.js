const User = require('../models/User');
const AppError = require('../utils/AppError');

const getAllUsers = async () => {
  const users = await User.find();
  return users;
};

const updateUser = async (id, updateData) => {
  const { role, status } = updateData;
  
  const user = await User.findById(id);
  if (!user) {
    throw new AppError('No user found with that ID', 404);
  }

  if (role) user.role = role;
  if (status) user.status = status;

  await user.save({ validateBeforeSave: false }); // skip validators if we only update role/status
  
  return user;
};

module.exports = {
  getAllUsers,
  updateUser
};
