// Rebuilds assets/Andrew-Collecott-Resume.pdf from the résumé page.
// Serve the site first (jekyll serve), then: node scripts/build-resume-pdf.js http://localhost:4000/resume/
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const url = process.argv[2] || 'http://localhost:4000/resume/';
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: path.join(__dirname, '..', 'assets', 'Andrew-Collecott-Resume.pdf'),
    preferCSSPageSize: true,
    printBackground: true,
  });
  await browser.close();
})();
