const BaseComponent = require('./base.component');

class HeaderNavComponent extends BaseComponent {
  constructor() {
    super('nav.top-navigation-ui-23');
  }

  /**
   *
   * @param {'services' | 'industries' | 'insights' | 'about' | 'careers'} param
   * @returns {WebdriverIO.ChainablePromiseElement}
   */
  link(param) {
    const selectors = {
      services: 'a.top-navigation__item-link[href="/services"]',
      industries: 'a.top-navigation__item-link:not([href])',
      insights: 'a.top-navigation__item-link[href="/insights"]',
      about: 'a.top-navigation__item-link[href="/about"]',
      careers: 'a.top-navigation__item-link[href="/careers"]',
    };

    return this.rootEl.$(selectors[param.toLowerCase()]);
  }

  get contactBtn() {
    return $$('//a[@href="https://www.epam.com/about/who-we-are/contact"]')[1];
  }
}

module.exports = HeaderNavComponent;
