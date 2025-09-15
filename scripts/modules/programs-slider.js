export function slideShow() {
  const programsSliderElement = document.querySelector('.programs-slider')
  const slides = document.querySelectorAll('.programs-slider__item')

  let currentSlide = 0

  setInterval(() => {
    programsSliderElement.scrollBy(100, 0)
    currentSlide++

    if(currentSlide >= slides.length-1) {
      currentSlide = 0
      programsSliderElement.scroll(0, 0)
    }

  }, 5000)
}