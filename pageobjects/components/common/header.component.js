const BaseComponent = require('./base.component');
const HeaderNavComponent = require('./header-nav.component');

class HeaderComponent extends BaseComponent {
  constructor() {
    super('header.header-ui-23');
    this.nav = new HeaderNavComponent();
  }

  get menuBtn() {
    return this.rootEl.$('button.hamburger-menu__button');
  }
}

module.exports = HeaderComponent;
