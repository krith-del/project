const r = require('express').Router();
const c = require('../controllers/reportController');
const auth = require('../middleware/auth');
r.use(auth);
r.get('/weekly', c.weeklyByEmployee);
r.get('/history', c.history);
module.exports = r;