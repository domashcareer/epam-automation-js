const HomePage = require('../pageobjects/pages/home.page');

const homePage = new HomePage();

describe('Home page tests', () => {
  before(async () => {
    await browser.setWindowSize(1420, 990);
  });

  beforeEach(async () => {
    await homePage.open();
  });

  it('should have the expected page title', async () => {
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'EPAM | Software Engineering & Product Development Services';
    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should open the main hamburger menu', async () => {
    await homePage.header.menuBtn.click();
    await expect(homePage.sideMenu.rootEl).toBeDisplayed();
  });

  it('should navigate to the Services page', async () => {
    await homePage.header.nav.link('services').click();
    await expect(browser).toHaveTitle('Services | EPAM');
  });

  it('should change main slider pagination', async () => {
    await homePage.mainSlider.nextBtn.click();
    const currentSlideNumber = await homePage.mainSlider.currentSlideNumber.getText();
    await expect(currentSlideNumber).toEqual('02');
  });

  it('should navigate to the Contact page', async () => {
    await homePage.header.nav.contactBtn.click();
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'Learn more about EPAM and Contact Us | EPAM';
    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should close cookies popup', async () => {
    await homePage.cookiesPopup.acceptBtn.click();
    await expect(homePage.cookiesPopup.rootEl).not.toBeDisplayed();
  });
});
