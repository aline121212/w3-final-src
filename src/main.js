import './style.css'
import '@fontsource/luckiest-guy'
import '@fontsource-variable/plus-jakarta-sans';
import { gsapAnimations } from './gsap.js'
import "@google/model-viewer"
import "./galerie.js"
import "./contact.js"
import "./graphique.js"


gsapAnimations()


const musique = document.querySelector("#musique")
const btnSon = document.querySelector("#btn-son")

if (musique && btnSon) {
  musique.volume = 0.3

  btnSon.addEventListener("change", () => {
    if (btnSon.checked) {
      musique.play()
    } else {
      musique.pause()
    }
  })
}