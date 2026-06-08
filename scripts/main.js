import Header from './Header.js'
import SliderControls from './Slider.js'

new Header()

if ('requestIdleCallback' in window) {
  requestIdleCallback(
    () => {
      new SliderControls('.advantages__list', '.slider__button--prev', '.slider__button--next')
      new SliderControls('.health__footer', '.slider__button--prev', '.slider__button--next')
    },
    { timeout: 2000 }
  )
} else {
  setTimeout(() => {
    new SliderControls('.advantages__list', '.slider__button--prev', '.slider__button--next')
    new SliderControls('.health__footer', '.slider__button--prev', '.slider__button--next')
  }, 100)
}
