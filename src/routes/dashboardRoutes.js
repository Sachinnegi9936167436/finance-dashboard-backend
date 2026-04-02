const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');
const { restrictTo } = require('../middleware/roleMiddleware');

const router = express.Router();

// Viewers, Analysts, and Admins can view dashboard
router.use(protect, restrictTo('viewer', 'analyst', 'admin'));

router.get('/summary', dashboardController.getSummary);
router.get('/category-breakdown', dashboardController.getCategoryBreakdown);
router.get('/trends', dashboardController.getTrends);
router.get('/recent', dashboardController.getRecentRecords);

module.exports = router;
