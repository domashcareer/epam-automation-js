const BasePage = require('./base.page');
const LinksComponent = require('../components/careers/links.component');
const FilterComponent = require('../components/careers/filter.component');

class CareerstPage extends BasePage {
  constructor() {
    super('/careers');
    this.links = new LinksComponent();
    this.filter = new FilterComponent();
  }
}

module.exports = CareerstPage;
