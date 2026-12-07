const { Given, BeforeAll, Then, When } = require('@wdio/cucumber-framework');
const ContactPage = require('../../pageobjects/pages/contact.page');

const contactPage = new ContactPage();

BeforeAll(async () => {
  await browser.setWindowSize(1420, 990);
});

Given('I open the "Contact" page', async () => {
  await contactPage.open();
});

When('I enter {string} into the first name field', async (firstName) => {
  await contactPage.form.input('userFirstName').setValue(firstName);
});

When('I enter {string} into the last name field', async (lastName) => {
  await contactPage.form.input('userLastName').setValue(lastName);
});

When('I enter {string} into the phone field', async (phone) => {
  await contactPage.form.input('userPhone').setValue(phone);
});

When('I enter {string} into the company field', async (company) => {
  await contactPage.form.input('userCompany').setValue(company);
});

When('I enter {string} into the email field', async (email) => {
  await contactPage.form.input('userEmail').setValue(email);
});

When('I select "Other" in the "How did you hear about EPAM?" field', async () => {
  await contactPage.form.rootEl.$('select[name=user_comment_how_hear_about] + span').click();
  await contactPage.form.rootEl.$('.select2-results__option*=Other').click();
});

When('I submit the contact form', async () => {
  await contactPage.form.submitBtn.click();
});

Then('the validation tooltip should be displayed', async () => {
  await expect(contactPage.form.validationTooltip).toBeDisplayed();
});

Then('the validation tooltip visibility should be {word}', async (visibility) => {
  const isDisplayed = await contactPage.form.validationTooltip.isDisplayed();
  await expect(isDisplayed).toEqual(visibility === 'false');
});
