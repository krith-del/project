const r = require('express').Router();
const c = require('../controllers/lateController');
const auth = require('../middleware/auth');
r.use(auth);
r.post('/mark', c.markLate);
r.post('/unmark', c.unmarkLate);
r.get('/today', c.todayList);
r.get('/week-total', c.weekTotal);
module.exports = r;