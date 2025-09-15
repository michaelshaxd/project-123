export function videoOverlay() {
  const buttonPreviewElement = document.querySelector('.preview__button')
  const videoOverlayElement = document.querySelector('.video-overlay')

  document.addEventListener('click', (event) => {
    if(event.target !== buttonPreviewElement) {
      return;
    }

    videoOverlayElement.classList.toggle('video-overlay-active')
    document.querySelector('html').classList.toggle('off-scroll')
  })

  videoOverlayElement.addEventListener('click', (event) => {
    videoOverlayElement.classList.remove('video-overlay-active')
    document.querySelector('html').classList.remove('off-scroll')
  })
}