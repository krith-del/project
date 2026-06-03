const r = require('express').Router();
const c = require('../controllers/settingController');
const auth = require('../middleware/auth');
r.use(auth);
r.get('/', c.get);
r.put('/', c.update);
r.get('/logs', c.logs);
module.exports = r;