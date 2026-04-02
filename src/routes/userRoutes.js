const express = require('express');
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { restrictTo } = require('../middleware/roleMiddleware');
const Joi = require('joi');
const validate = require('../middleware/validateMiddleware');

const router = express.Router();

// Only admin can access user routes
router.use(protect, restrictTo('admin'));

router.route('/')
  .get(userController.getUsers);

router.route('/:id')
  .patch(
    validate(Joi.object({
      role: Joi.string().valid('viewer', 'analyst', 'admin'),
      status: Joi.string().valid('active', 'inactive')
    }).min(1)),
    userController.updateUser
  );

module.exports = router;
