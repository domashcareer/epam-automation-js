const { Given, BeforeAll, Then, When } = require('@wdio/cucumber-framework');
const CareersPage = require('../../pageobjects/pages/careers.page');

const careersPage = new CareersPage();

BeforeAll(async () => {
  await browser.setWindowSize(1420, 990);
});

Given('I open the "Careers" page', async () => {
  await careersPage.open();
});

Then('the supporting page link should be displayed', async () => {
  await expect(careersPage.links.supportLink).toBeDisplayed();
});

When('I navigate to the jobs section', async () => {
  await careersPage.links.jobsLink.click();
});

When('I remember the current amount of jobs', async function () {
  this.jobsAmountBefore = await careersPage.filter.jobsAmount.getText();
});

When('I select the remote jobs filter', async () => {
  await careersPage.filter.remoteBtn.click();
});

Then('the amount of jobs should change', async function () {
  await expect(careersPage.filter.jobsAmount.getText())
    .not.toEqual(this.jobsAmountBefore);
});

When('I clear all filters', async () => {
  await careersPage.filter.clearBtn.click();
});

Then('the remote jobs checkbox should not be selected', async () => {
  await expect(careersPage.filter.remoteCheckbox).not.toBeSelected();
});
