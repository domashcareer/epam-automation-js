const { Given, BeforeAll, Then, When } = require('@wdio/cucumber-framework');
const HomePage = require('../../pageobjects/pages/home.page');

const homePage = new HomePage();

BeforeAll(async () => {
  await browser.setWindowSize(1420, 990);
});

Given('I open the "Home" page', async () => {
  await homePage.open();
});

When('I click the hamburger menu button', async () => {
  await homePage.header.menuBtn.click();
});

Then('the side menu should be displayed', async () => {
  await expect(homePage.sideMenu.rootEl).toBeDisplayed();
});

When('I click the Services navigation link', async () => {
  await homePage.header.nav.link('services').click();
});

When('I click the next slide button', async () => {
  await homePage.mainSlider.nextBtn.click();
});

Then('the current slide number should be {string}', async (expectedNumber) => {
  const currentSlideNumber = await homePage.mainSlider.currentSlideNumber.getText();
  await expect(currentSlideNumber).toEqual(expectedNumber);
});

When('I click the Contact button', async () => {
  await homePage.header.nav.contactBtn.click();
});

When('I accept cookies', async () => {
  await homePage.cookiesPopup.acceptBtn.click();
});

Then('the cookies popup should not be displayed', async () => {
  await expect(homePage.cookiesPopup.rootEl).not.toBeDisplayed();
});
