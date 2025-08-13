const puppeteer = require('puppeteer');

async function scrapeWWR(query = 'Node') {
  const url = `https://weworkremotely.com/remote-jobs/search?term=${encodeURIComponent(query)}`;

  try {
    // Launch Puppeteer browser and create a page instance
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    // Navigate to the target URL
    await page.goto(url, { waitUntil: 'networkidle2' });
    
    await page.waitForSelector('.new-listing-container', { timeout: 1000 }); 
    // Wait for the job listings to load
    await page.waitForSelector('.new-listing-container');

    // Extract job listings from the page
    const jobListings = await page.evaluate(() => {
      const jobs = [];

      // Loop through each job listing
      document.querySelectorAll('.new-listing-container').forEach((listing) => {
        const title = listing.querySelector('.new-listing__header__title')?.textContent.trim();
        const company = listing.querySelector('.new-listing__company-name')?.textContent.trim();
        const location = listing.querySelector('.new-listing__company-headquarters')?.textContent.trim();
        const jobUrl = listing.querySelector('a')?.getAttribute('href');
        const companyUrl = listing.querySelector('.tooltip--flag-logo a')?.getAttribute('href');

        if (title && company && jobUrl) {
          jobs.push({
            title,
            company,
            location,
            url: `https://weworkremotely.com${jobUrl}`,
            companyUrl: `https://weworkremotely.com${companyUrl}`,
            source: 'weworkremotely'
          });
        }
      });

      return jobs;
    });

    // Close the browser
    await browser.close();

    // Return the job listings
    return jobListings;
  } catch (error) {
    console.error('Error scraping WeWorkRemotely:', error);
    return []; // Return an empty array in case of error
  }
}

module.exports = scrapeWWR;
