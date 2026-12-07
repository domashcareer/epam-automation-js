const HeaderComponent = require('../components/common/header.component');
const SideMenuComponent = require('../components/common/side-menu.component');
const CookiesPopupComponent = require('../components/common/cookies-popup.component');

class BasePage {
  constructor(url) {
    this.url = url;
    this.header = new HeaderComponent();
    this.sideMenu = new SideMenuComponent();
    this.cookiesPopup = new CookiesPopupComponent();
  }

  open() {
    return browser.url(this.url);
  }
}

module.exports = BasePage;
