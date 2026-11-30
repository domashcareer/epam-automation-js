describe('Careers page tests', () => {
  before(async () => {
    await browser.setWindowSize(1420, 990);
  });

  it('should have the expected page title', async () => {
    await browser.url('/careers');
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'Explore Professional Growth Opportunities | EPAM Careers';

    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should have link to supporting page', async () => {
    await browser.url('/careers');
    const standWithUkraineLink = $('//a[contains(@href, "epam-launches-ukraine-assistance-fund")]');

    await expect(standWithUkraineLink).toBeDisplayed();
  });

  it('should change amount of jobs', async () => {
    await browser.url('/careers');
    const startBtn = $('//div[@class="pinned-button"]//a[contains(@href, "start-your-search-here")]');
    await startBtn.click();
    const remoteCheckboxLabel = $$('input[name=vacancy_type-Remote] + label')[0];
    const jobsAmountBefore = await $$('div[role=status]')[0].getText();
    await remoteCheckboxLabel.click();

    await browser.waitUntil(async function () {
      return (await $$('div[role=status]')[0].getText()) !== jobsAmountBefore;
    }, {
      timeout: 5000,
      timeoutMsg: 'expected amount of jobs changed',
    });
  });

  it('should reset filters', async () => {
    await browser.url('/careers');
    const startBtn = $('//div[@class="pinned-button"]//a[contains(@href, "start-your-search-here")]');
    await startBtn.click();
    const remoteCheckbox = $$('input[name=vacancy_type-Remote]')[0];
    const remoteCheckboxLabel = $$('input[name=vacancy_type-Remote] + label')[0];
    await remoteCheckboxLabel.click();
    const clearBtn = $$('button[data-event-content=clear-all]')[0];
    await clearBtn.click();

    await expect(remoteCheckbox).not.toBeSelected();
  });
});
