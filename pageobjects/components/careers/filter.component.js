const BaseComponent = require('../common/base.component');

class FilterComponent extends BaseComponent {
  constructor() {
    super('.form-constructor');
  }

  get remoteBtn() {
    return $$('input[name=vacancy_type-Remote] + label')[0];
  }

  get remoteCheckbox() {
    return $$('input[name=vacancy_type-Remote] + label')[0];
  }

  get clearBtn() {
    return $$('button[data-event-content=clear-all]')[0];
  }

  get jobsAmount() {
    return $$('div[role=status]')[0];
  }
}

module.exports = FilterComponent;
