const BaseComponent = require('../common/base.component');

class FormComponent extends BaseComponent {
  constructor() {
    super('.form-constructor');
  }

  input(name) {
    const selectors = {
      userFirstName: 'input[name=user_first_name]',
      userLastName: 'input[name=user_last_name]',
      userEmail: 'input[name=user_email]',
      userPhone: 'input[name=user_phone]',
      userCompany: 'input[name=user_company]',
      userCity: 'input[name=user_city]',
      userComment: 'textarea[name=user_comment]',
    };
    return this.rootEl.$(selectors[name]);
  }

  select(name) {
    const selectors = {
      userPosition: 'select[name=user_position]',
      userCountry: 'select[name=user_country]',
      userCommentHowHearAbout: 'select[name=user_comment_how_hear_about]',
      mailSubjects: 'select[name=mail_subjects]',
    };
    return this.rootEl.$(selectors[name]);
  }

  get validationTooltip() {
    return this.rootEl.$('.email-ui.validation-field .validation-tooltip');
  }

  get submitBtn() {
    return this.rootEl.$('.button-submit button');
  }
}

module.exports = FormComponent;
