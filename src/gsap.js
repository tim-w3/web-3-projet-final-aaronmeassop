/* ====== IMPORTATIONS ====== */
import gsap from "gsap"

import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

/* ====== REGISTRATION ====== */
gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(ScrambleTextPlugin)
gsap.registerPlugin(DrawSVGPlugin)

/* ====== ANIMATIONS ====== */
export function gsapAnimations() {

    // Scramble du titre
    if (document.querySelector(".hero__titre")) {
        gsap.timeline()
            .to(".hero__titre", {
                duration: 1.5,
                scrambleText: {
                    text: "SURF RYTHME",
                    revealDelay: 0.5
                }
            })

            // Opacity de 0 a 100
            .from(".hero__desc", { opacity: 0, duration: 1 }, "-=0.5")
    }

    // ScrollTrigger - Lancement
    if (document.querySelector(".lancement")) {
        gsap.from(".lancement", { opacity: 0, scrollTrigger: { trigger: ".lancement", start: "top 80%" } })
    }

    // Fleche trace SVG
    if (document.querySelector(".trace1")) {
        gsap.fromTo(".trace1", { drawSVG: "0%" }, { drawSVG: "100%", scrollTrigger: { trigger: ".fleche1", scrub: 1 } })
        gsap.fromTo(".trace2", { drawSVG: "0%" }, { drawSVG: "100%", scrollTrigger: { trigger: ".fleche2", scrub: 1 } })
        gsap.fromTo(".trace3", { drawSVG: "0%" }, { drawSVG: "100%", scrollTrigger: { trigger: ".fleche3", scrub: 1 } })
    }

}