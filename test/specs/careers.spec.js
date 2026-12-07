const CareersPage = require('../pageobjects/pages/careers.page');

const careersPage = new CareersPage();

describe('Careers page tests', () => {
  before(async () => {
    await browser.setWindowSize(1420, 990);
  });

  beforeEach(async () => {
    await careersPage.open();
  });

  it('should have the expected page title', async () => {
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'Explore Professional Growth Opportunities | EPAM Careers';

    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should have link to supporting page', async () => {
    await expect(careersPage.links.supportLink).toBeDisplayed();
  });

  it('should change amount of jobs', async () => {
    await careersPage.links.jobsLink.click();
    const jobsAmountBefore = await careersPage.filter.jobsAmount.getText();
    await careersPage.filter.remoteBtn.click();
    await expect(careersPage.filter.jobsAmount.getText()).not.toEqual(jobsAmountBefore);
  });

  it('should reset filters', async () => {
    await careersPage.links.jobsLink.click();
    await careersPage.filter.remoteBtn.click();
    await careersPage.filter.clearBtn.click();
    await expect(careersPage.filter.remoteCheckbox).not.toBeSelected();
  });
});
