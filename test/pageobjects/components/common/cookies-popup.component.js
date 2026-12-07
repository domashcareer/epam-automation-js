const BaseComponent = require('./base.component');

class CookiesPopupComponent extends BaseComponent {
  constructor() {
    super('#onetrust-consent-sdk #onetrust-banner-sdk');
  }

  get acceptBtn() {
    return this.rootEl.$('button[id="onetrust-accept-btn-handler"]');
  }
}

module.exports = CookiesPopupComponent;
