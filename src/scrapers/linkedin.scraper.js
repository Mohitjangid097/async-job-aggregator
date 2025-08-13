const puppeteer = require('puppeteer');

async function scrapeLinkedin(query = 'Javascript', location = 'Salt Lake City, Utah') {
    // Launch Puppeteer in non-headless mode (visible browser)
    const browser = await puppeteer.launch({ headless: true, slowMo: 50 }); // slowMo helps to see actions
    const page = await browser.newPage();

    // Navigate to the LinkedIn job search page
    const url = `https://www.linkedin.com/jobs/search/?keywords=${query}&location=${encodeURIComponent(location)}`;
    await page.goto(url, { waitUntil: 'networkidle2' });

    // Wait for the job cards to load
    await page.waitForSelector('.base-card__full-link');

    // Extract job data
    const jobs_data = await page.evaluate(() => {
        let jobs = [];
        // Select all the job links
        const jobCards = document.querySelectorAll('.base-card');

        jobCards.forEach((card) => {
            const title = card.querySelector('.sr-only')?.innerText.trim() || 'No Title';
            const company = card.querySelector('.base-search-card__subtitle')?.innerText.trim() || 'No Company';
            const location = card.querySelector('.job-search-card__location')?.innerText.trim() || 'No Location';
            const path = card.querySelector('a.base-card__full-link')?.getAttribute('href') || 'No Path';
            const url = path ? `https://www.linkedin.com${path}` : 'No URL'; // Full URL for the job

            jobs.push({
                title,
                company,
                location,
                source : 'Linkedin',
                url
            });
        });

        return jobs;
    });

    // Close the browser after extraction
    await browser.close();
    return jobs_data.slice(0, 40); // Return top 40 jobs
}

module.exports = scrapeLinkedin;
