const BaseComponent = require('../common/base.component');

class LinksComponent extends BaseComponent {
  constructor() {
    super('.content-container');
  }

  get supportLink() {
    return this.rootEl.$('//a[contains(@href, "epam-launches-ukraine-assistance-fund")]');
  }

  get jobsLink() {
    return this.rootEl.$('//div[@class="pinned-button"]//a[contains(@href, "start-your-search-here")]');
  }
}

module.exports = LinksComponent;
