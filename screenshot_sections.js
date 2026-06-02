const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3001', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  // Scroll to trigger animations
  for (let i = 0; i < 10; i++) {
    await page.evaluate(() => window.scrollBy(0, 800));
    await page.waitForTimeout(500);
  }
  
  // Scroll back to top and take full page screenshot
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1000);
  
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_full2.png', fullPage: true });
  
  // Check for console errors
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  
  // Scroll to about section and take screenshot
  await page.evaluate(() => document.getElementById('about')?.scrollIntoView());
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_about.png' });
  
  // Scroll to experience section
  await page.evaluate(() => document.getElementById('experience')?.scrollIntoView());
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_experience.png' });
  
  // Scroll to projects section
  await page.evaluate(() => document.getElementById('projects')?.scrollIntoView());
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_projects.png' });
  
  // Scroll to skills section
  await page.evaluate(() => document.getElementById('skills')?.scrollIntoView());
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_skills.png' });
  
  // Scroll to contact section
  await page.evaluate(() => document.getElementById('contact')?.scrollIntoView());
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_contact.png' });
  
  await browser.close();
  console.log('All screenshots saved');
  if (errors.length) console.log('Errors:', errors);
})();
