const axios = require('axios');
const cheerio = require('cheerio');

async function scrapeRemoteOK(query = 'node') {
  const url = `https://remoteok.com/remote-${encodeURIComponent(query)}-jobs`;
  const { data } = await axios.get(url, { timeout: 10000, headers: { 'User-Agent': 'Mozilla/5.0' } });
  const $ = cheerio.load(data);
  const results = [];

  $('tr.job').each((i, el) => {
    const title = $(el).find('h2').text().trim();
    const company = $(el).find('.companyLink > h3').text().trim() || $(el).find('.company').text().trim();
    const url = $(el).attr('data-href') ? `https://remoteok.com${$(el).attr('data-href')}` : null;
    const location = $(el).find('.location').text().trim();
    if (title && url) results.push({ title, company, location, url, source: 'remoteok' });
  });

  return results.slice(0, 40);
}

module.exports = scrapeRemoteOK;