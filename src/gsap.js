import gsap from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin"

gsap.registerPlugin(ScrollToPlugin)
gsap.registerPlugin(MorphSVGPlugin)

export function gsapAnimations() {

  if (document.querySelector("footer")) {
    gsap.set("body", { minHeight: "100vh", display: "flex", flexDirection: "column" })
    gsap.set("main", { flexGrow: 1 })
  }


  const boutonJouer = document.querySelector("#bouton-jouer")

  if (boutonJouer) {
    boutonJouer.addEventListener("click", (event) => {
      event.preventDefault()
      gsap.to(window, {
        duration: 1,
        ease: "power2.inOut",
        scrollTo: { y: "#itch", offsetY: 20 },
      })
    })
  }
}

//icone volume
const btnSon = document.querySelector("#btn-son")
if (btnSon && document.querySelector("#icone-son")) {
  btnSon.addEventListener("change", () => {
    gsap.to("#icone-son", {
      morphSVG: btnSon.checked ? "#forme-son" : "#forme-muet",
      duration: 0.4,
    })
  })
}


// tomate to galerie
const tomate = document.querySelector("#tomate-galerie")
if (tomate) {
  tomate.addEventListener("click", (event) => {
    event.preventDefault()
    gsap.to(window, { duration: 1, ease: "power2.inOut", scrollTo: { y: "#galerie", offsetY: 130 } })
  })
}
export { gsap }