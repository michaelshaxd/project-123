const burgerButtonElement = document.querySelector('.burger');
const overlayElement = document.querySelector('.overlay');
const overlayNavLinkElements = document.querySelectorAll('.overlay__nav-link')

export function burgerButtonToggle() {
    burgerButtonElement.addEventListener('click', () => {
        burgerButtonElement.classList.toggle('burger-active')
        overlayElement.classList.toggle('overlay-active')
    })

    document.addEventListener('click', (event) => {
        overlayNavLinkElements.forEach(link => {
            if (event.target === link) {
                burgerButtonElement.classList.remove('burger-active')
                overlayElement.classList.remove('overlay-active')
            }
        })
    })
}
