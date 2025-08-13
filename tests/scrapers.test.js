const scrapeRemoteOK = require("../src/scrapers/remoteok.scraper");
const scrapeLinkedin = require("../src/scrapers/linkedin.scraper");
const scrapeWWR = require("../src/scrapers/weworkremotely.scraper");

describe("Job Scrapers", () => {
  jest.setTimeout(30000); // Allow extra time for HTTP requests

  test("RemoteOK returns an array of jobs", async () => {
    const jobs = await scrapeRemoteOK();
    expect(Array.isArray(jobs)).toBe(true);
  });

  test("LinkedIn returns an array of jobs", async () => {
    const jobs = await scrapeLinkedin();
    expect(Array.isArray(jobs)).toBe(true);
  });

  test("WeWorkRemotely returns an array of jobs", async () => {
    const jobs = await scrapeWWR();
    expect(Array.isArray(jobs)).toBe(true);
  });
});
