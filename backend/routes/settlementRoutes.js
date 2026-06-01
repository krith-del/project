const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/settlementController');

router.use(auth);
router.get('/', ctrl.list);
router.get('/inventory', ctrl.inventory);
router.post('/close', ctrl.closeCurrentWeek);

module.exports = router;