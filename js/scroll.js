
// start active scroll 

let header = document.querySelector("header")

window.onscroll = function () {
    if (this.scrollY >= 50) {
        header.classList.add("active")
    } else {
        header.classList.remove("active")
    }
}
// end active scroll 

// menu-icon
let nav_links = document.getElementById("links");

function Open_colose_Menu() {
    nav_links.classList.toggle("active")
}


/*////////////// section animation///////////////////*/

const images = document.querySelectorAll(".animate");

window.addEventListener("scroll", () => {

    const triggerBottom = window.innerHeight / 5 * 4;
    images.forEach(img => {
        const imgTop = img.getBoundingClientRect().top;
        if (imgTop < triggerBottom) {
            img.classList.add("show");
        } else {
            img.classList.remove("show");
        }
    });

});