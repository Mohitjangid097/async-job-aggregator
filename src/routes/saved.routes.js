const express = require('express');
const router = express.Router();
const Job = require('../models/job');
const { stringify } = require('csv-stringify');

// POST /saved  -> save a job (body contains job fields or url)
router.post('/', async (req, res) => {
  try {
    const { title, company, location, url, source, description } = req.body;
    if (!url || !title) return res.status(400).json({ error: 'title and url are required' });

    const [job, created] = await Job.findOrCreate({ where: { url }, defaults: { title, company, location, url, source, description } });
    return res.json({ job, created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Save failed', detail: err.message });
  }
});

// GET /saved  -> list saved jobs with filters ?q=&source=&applied=true/false
router.get('/', async (req, res) => {
  try {
    const { q, source, applied } = req.query;
    const where = {};
    if (source) where.source = source;
    if (applied === 'true') where.isApplied = true;
    if (applied === 'false') where.isApplied = false;

    const Op = require('sequelize').Op;
    if (q) where[Op.or] = [
      { title: { [Op.like]: `%${q}%` } },
      { company: { [Op.like]: `%${q}%` } },
      { location: { [Op.like]: `%${q}%` } }
    ];

    const jobs = await Job.findAll({ where, order: [['savedAt', 'DESC']] });
    res.json({ count: jobs.length, jobs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Fetch failed', detail: err.message });
  }
});

// POST /saved/:id/apply -> mark applied
router.post('/:id/apply', async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) return res.status(404).json({ error: 'Not found' });
    job.isApplied = true;
    await job.save();
    res.json({ job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Update failed', detail: err.message });
  }
});

// GET /saved/export?applied=true -> CSV of applied jobs
router.get('/export', async (req, res) => {
  try {
    const applied = req.query.applied === 'true';
    const where = applied ? { isApplied: true } : {};
    const jobs = await Job.findAll({ where, order: [['savedAt', 'DESC']] });

    const columns = ['id', 'title', 'company', 'location', 'url', 'source', 'isApplied', 'savedAt'];

    res.setHeader('Content-disposition', `attachment; filename=applied-jobs.csv`);
    res.setHeader('Content-Type', 'text/csv');

    const stringifier = stringify({ header: true, columns });
    stringifier.pipe(res);
    for (const j of jobs) stringifier.write(columns.map(c => j[c]));
    stringifier.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Export failed', detail: err.message });
  }
});

module.exports = router;