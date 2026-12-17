// IMPORTATIONS 
import PhotoSwipeLightbox from "photoswipe/lightbox"
import PhotoSwipe from "photoswipe"
import "photoswipe/style.css"

// CONDITION

if (document.querySelector(".galerie__grille")) {
    const lightbox = new PhotoSwipeLightbox({
        gallery: ".galerie__grille",   // le conteneur de la galerie
        children: "a",                 // les liens à l'intérieur
        pswpModule: PhotoSwipe         // le core
    })

    lightbox.init()
}