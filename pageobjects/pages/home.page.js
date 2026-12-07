const BasePage = require('./base.page');
const MainSliderComponent = require('../components/home/main-slider.component');

class HomePage extends BasePage {
  constructor() {
    super('/');
    this.mainSlider = new MainSliderComponent();
  }
}

module.exports = HomePage;
