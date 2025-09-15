const searchButtonElement = document.querySelector('.search__button')
const searchElement = document.querySelector('.search')
const headerBodyElement = document.querySelector('.header__body')
const htmlElement = document.documentElement

export function searchButtonTranslate() {
  if (htmlElement.clientWidth < 1025) {
    headerBodyElement.appendChild(searchButtonElement)
  }
  else{
    searchElement.appendChild(searchButtonElement)
  }
}