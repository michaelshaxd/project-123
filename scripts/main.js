import {burgerButtonToggle} from './modules/burger-button.js'
import {searchButtonTranslate} from './modules/search-button.js'
import {videoOverlay} from "./modules/video-overlay.js";
import {slideShow} from "./modules/programs-slider.js"

burgerButtonToggle()

window.addEventListener('resize', searchButtonTranslate)
searchButtonTranslate()

videoOverlay()

slideShow()