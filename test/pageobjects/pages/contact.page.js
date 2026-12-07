const BasePage = require('./base.page');
const FormComponent = require('../components/contact/form.component');

class ContactPage extends BasePage {
  constructor() {
    super('/about/who-we-are/contact');
    this.form = new FormComponent();
  }
}

module.exports = ContactPage;
