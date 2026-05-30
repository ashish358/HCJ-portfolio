const hamburger = document.querySelector("#navbar-hamburger");
const navmenu = document.querySelector(".navbar-page-name-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navmenu.classList.toggle("active");
});

document.querySelectorAll(".navbar-page-name").forEach(n => {
    n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navmenu.classList.remove("active");
    });
});
