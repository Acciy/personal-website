const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3001', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_desktop.png', fullPage: true });
  
  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'D:\\2Vibe_Coding\\Personal_website\\verify_mobile.png', fullPage: true });
  
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  
  await browser.close();
  console.log('Screenshots saved');
  if (errors.length) console.log('Errors:', errors);
})();
