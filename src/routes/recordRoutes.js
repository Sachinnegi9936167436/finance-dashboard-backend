const express = require('express');
const recordController = require('../controllers/recordController');
const { protect } = require('../middleware/authMiddleware');
const { restrictTo } = require('../middleware/roleMiddleware');
const validate = require('../middleware/validateMiddleware');
const recordValidation = require('../validations/recordValidation');

const router = express.Router();

router.use(protect);

router.route('/')
  // Admin and Analyst can get records
  .get(restrictTo('admin', 'analyst'), recordController.getRecords)
  // Only Admin can create records
  .post(restrictTo('admin'), validate(recordValidation.createRecord), recordController.createRecord);

router.route('/:id')
  .get(restrictTo('admin', 'analyst'), recordController.getRecord)
  .patch(restrictTo('admin'), validate(recordValidation.updateRecord), recordController.updateRecord)
  .delete(restrictTo('admin'), recordController.deleteRecord);

module.exports = router;
