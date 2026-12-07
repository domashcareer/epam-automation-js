const { Then } = require('@wdio/cucumber-framework');

Then('the page title should be {string}', async (expectedTitle) => {
  const pageTitle = await browser.getTitle();
  await expect(pageTitle).toEqual(expectedTitle);
});
