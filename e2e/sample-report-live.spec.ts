import {test,expect} from '@playwright/test';

// These tests use playwright.config.ts baseURL: https://tenirlabs.cc by default.
// They then verify the deployed, public sample-report route; with E2E_TARGET=build, the one in dist/.
test.describe('Public fictional report preview before the AI questionnaire',()=>{
  const cases=[
    {locale:'FR',route:'/parcours-ia/',label:/exemple fictif/i},
    {locale:'EN',route:'/en/ai-readiness/',label:/fictional sample/i},
  ];
  for(const entry of cases){
    test(entry.locale+': direct-start question one opens a complete fictional example',async({page})=>{
      const r=await page.goto(entry.route+'?start=1',{waitUntil:'domcontentloaded'});
      expect(r?.status()).toBe(200);
      await expect(page.locator('#pa-question')).toBeVisible();
      await expect(page.locator('#pa-question-example')).toBeVisible();
      await page.locator('#pa-question-example a').click();
      await expect(page).toHaveURL(/\?example=1$/);
      await expect(page.locator('#pa-report')).toBeVisible();
      await expect(page.locator('#pa-example-banner')).toContainText(entry.label);
      await expect(page.locator('#pa-priorities li')).toHaveCount(3);
      await expect(page.locator('#pa-dimensions .pa-dimension')).toHaveCount(6);
      await expect(page.locator('#pa-offer-actions')).toBeHidden();
      await expect(page.locator('#pa-talk')).not.toHaveAttribute('href',/mailto:/);
      await page.locator('#pa-example-begin').click();
      await expect(page.locator('#pa-question')).toBeVisible();
      await expect(page.locator('#pa-options input:checked')).toHaveCount(0);
      await expect(page.locator('#pa-example-banner')).toBeHidden();
      await expect(page).not.toHaveURL(/example=1/);
    });
  }
});
