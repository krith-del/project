const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/analyticsController');

router.use(auth);
router.get('/leaderboard', ctrl.leaderboard);
router.get('/monthly',     ctrl.monthly);
router.get('/punctual',    ctrl.mostPunctual);

module.exports = router;