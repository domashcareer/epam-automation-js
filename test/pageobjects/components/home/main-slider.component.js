const BaseComponent = require('../common/base.component');

class MainSliderComponent extends BaseComponent {
  constructor() {
    super('.slider.section:first-child');
  }

  get nextBtn() {
    return this.rootEl.$('.slider__right-arrow.slider-navigation-arrow');
  }

  get currentSlideNumber() {
    return this.rootEl.$('.slider__pagination--current-page');
  }
}

module.exports = MainSliderComponent;
