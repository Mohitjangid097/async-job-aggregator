const express = require('express');
const bodyParser = require('express').json;
require('dotenv').config();
const sequelize = require('./db');
const Job = require('./models/job');

const jobsRouter = require('./routes/jobs.routes');
const savedRouter = require('./routes/saved.routes');

const app = express();
app.use(bodyParser());

app.get('/', (req, res) => res.json({ ok: true, msg: 'Async Job scrapper API' }));
app.use('/jobs', jobsRouter);
app.use('/saved', savedRouter);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
}

start();