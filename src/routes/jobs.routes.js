const express = require('express');
const router = express.Router();
const { runAllScrapers } = require('../services/scraperService');
const Job = require('../models/job');

// GET /jobs?s=q&location=&persist=true
// runs scrapers and returns results. If persist=true, saves non-duplicate entries to DB as 'saved snapshots'
router.get('/', async (req, res) => {
    try {
      const query = req.query.q || 'node.js';
      const location = req.query.location || '';
      const persist = req.query.persist === 'true';
  
      const results = await runAllScrapers({ query, location });
  
      if (persist) {
        // upsert by url
        const upserts = results.map(r => Job.findOrCreate({ where: { url: r.url }, defaults: r }));
        await Promise.all(upserts);
      }
  
      res.json({ count: results.length, results });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Scraping failed', detail: err.message });
    }
  });
  
  module.exports = router;