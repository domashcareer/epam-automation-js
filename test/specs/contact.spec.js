const ContactPage = require('../pageobjects/pages/contact.page');

const contactPage = new ContactPage();

describe('Contact page tests', () => {
  before(async () => {
    await browser.setWindowSize(1420, 990);
  });

  beforeEach(async () => {
    await contactPage.open();
  });

  it('should have the expected page title', async () => {
    const pageTitle = await browser.getTitle();
    const expectedTitle = 'Learn more about EPAM and Contact Us | EPAM';
    await expect(pageTitle).toEqual(expectedTitle);
  });

  it('should have an error message with empty email', async () => {
    await contactPage.form.input('userFirstName').setValue('John');
    await contactPage.form.input('userLastName').setValue('Doe');
    await contactPage.form.submitBtn.click();
    await expect(contactPage.form.validationTooltip).toBeDisplayed();
  });
});
