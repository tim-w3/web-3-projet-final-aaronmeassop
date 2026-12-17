/* ====== IMPORTATIONS ====== */
import { gsapAnimations } from "./gsap.js";
import "./galerie.js"
import "./contact.js"

/* ====== ANIMATIONS ====== */
gsapAnimations()

/* SAUVEGARDE THÈME APRÈS REFRESH */
const interrupteur = document.querySelector(".theme-controller")

if (localStorage.getItem("theme") === "themeJour") {
    interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
 if (interrupteur.checked) {
    localStorage.setItem("theme", "themeJour")
 } else {
    localStorage.setItem("theme", "themeNuit")
 }
})

/* MUSIQUE ET SON */
const musique = document.querySelector(".musique")
const sonClic = document.querySelector(".son-clic")
const boutonMuet = document.querySelector(".bouton_muet")

musique.volume = 0.4

/* Bouton pour couper la musique */
boutonMuet.addEventListener("click", () => {
    if (musique.paused) {
        musique.play()
        boutonMuet.innerHTML = '<span class="text-xl"><span class="icon-volume-2"></span></span>'
    } else {
        musique.pause()
        boutonMuet.innerHTML = '<span class="text-xl"><span class="icon-volume-x"></span></span>'
    }
})

interrupteur.addEventListener("change", () => {
   sonClic.currentTime = 0
   sonClic.play()
})