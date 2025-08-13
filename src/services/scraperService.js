const scrapeLinkedin = require('../scrapers/linkedin.scraper');
const scrapeRemoteOK = require('../scrapers/remoteok.scraper');
const scrapeWWR = require('../scrapers/weworkremotely.scraper');

// run scrapers in parallel and combine unique results by URL
async function runAllScrapers({ query = 'node.js', location = '' } = {}) {
  const promises = [
    scrapeRemoteOK(query),
    scrapeWWR(query),
    scrapeLinkedin(query, location)
  ];

  const results = await Promise.allSettled(promises);
  const combined = [];
  results.forEach(r => {
    if (r.status === 'fulfilled' && Array.isArray(r.value)) combined.push(...r.value);
  });
  // dedupe by url
  const seen = new Set();
  const deduped = [];
  for (const j of combined) {
    if (!j.url) continue;
    if (!seen.has(j.url)) {
      seen.add(j.url);
      deduped.push(j);
    }
  }

  return deduped;
}

module.exports = { runAllScrapers };
