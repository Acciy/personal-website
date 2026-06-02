const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  try {
    await page.goto('http://localhost:3001/', { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(4000);
    
    await page.screenshot({ path: 'D:/2Vibe_Coding/Personal_website/screenshot-hero.png' });
    
    // Scroll to bottom for full page
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(2000);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000);
    
    await page.screenshot({ path: 'D:/2Vibe_Coding/Personal_website/screenshot-full.png', fullPage: true });
    
    console.log('Screenshots taken successfully');
  } catch (e) {
    console.error('Error:', e.message);
  }
  
  await browser.close();
})();