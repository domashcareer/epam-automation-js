describe('Contact page tests', () => {
  before(async () => {
    await browser.setWindowSize(1420, 990);
  });

  it('should have the expected page title', async () => {
    await browser.url('/about/who-we-are/contact');
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'Learn more about EPAM and Contact Us | EPAM';

    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should have an error message with empty email', async () => {
    await browser.url('/about/who-we-are/contact');
    await $('input[name=user_first_name]').setValue('John');
    await $('input[name=user_last_name]').setValue('Doe');

    await $('.button-submit button').click();

    await expect($('.email-ui.validation-field .validation-tooltip')).toBeDisplayed();
  });
});
