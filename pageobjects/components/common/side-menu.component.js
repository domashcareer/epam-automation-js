const BaseComponent = require('./base.component');

class SideMenuComponent extends BaseComponent {
  constructor() {
    super('//div[@class="os-content"]');
  }
}

module.exports = SideMenuComponent;
