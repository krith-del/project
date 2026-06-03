require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const { sequelize } = require('./models');
const { startAllCronJobs } = require('./utils/cronJobs');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth',        require('./routes/auth'));
app.use('/api/employees',   require('./routes/employees'));
app.use('/api/late',        require('./routes/late'));
app.use('/api/reports',     require('./routes/reports'));
app.use('/api/settings',    require('./routes/settings'));
app.use('/api/settlements', require('./routes/settlementRoutes'));
app.use('/api/analytics',   require('./routes/analyticsRoutes'));

app.get('/', (_, res) => res.send('Snack Fund API running'));

const PORT = process.env.PORT || 5000;

sequelize.authenticate().then(() => {
  console.log('Database connected');
  startAllCronJobs();
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
}).catch(err => {
  console.error('Database connection failed:', err);
  process.exit(1);
});