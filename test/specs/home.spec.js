describe('Home page tests', () => {
  before(async () => {
    await browser.setWindowSize(1420, 990);
  });

  it('should have the expected page title', async () => {
    await browser.url('/');
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'EPAM | Software Engineering & Product Development Services';

    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should open the main hamburger menu', async () => {
    await browser.url('/');
    await $('.hamburger-menu__button').click();

    await expect($('//div[@class=\'os-content\']')).toBeDisplayed();
  });

  it('should navigate to the Services page', async () => {
    await browser.url('/');
    const links = $$('.top-navigation__item-link');
    await links[0].click();

    await expect(browser).toHaveTitle('Services | EPAM');
  });

  it('should change main slider pagination', async () => {
    await browser.url('/');
    const sliderNextBtn = $('.slider.section:first-child .slider__right-arrow.slider-navigation-arrow');
    await sliderNextBtn.click();

    const currentSlideNumber = await $('.slider.section:first-child .slider__pagination--current-page').getText();

    await expect(currentSlideNumber).toEqual('02');
  });

  it('should navigate to the Contact page', async () => {
    await browser.url('/');
    const contactBtn = $$('//a[@href="https://www.epam.com/about/who-we-are/contact"]')[1];
    await contactBtn.click();
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'Learn more about EPAM and Contact Us | EPAM';

    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should close cookies popup', async () => {
    await browser.url('/');
    await $('//button[@id="onetrust-accept-btn-handler"]').click();
    const popup = $('#onetrust-consent-sdk #onetrust-banner-sdk');

    await browser.waitUntil(async function () {
      return (await popup.getCSSProperty('display')).value === 'none';
    }, {
      timeout: 5000,
      timeoutMsg: 'expected popup to be closed after 5s',
    });
  });
});
