const hamburgerBtn = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("#navMenu a");

// STEP 2

hamburgerBtn.addEventListener("click", function () {
    navMenu.classList.toggle("nav-open");
    hamburgerBtn.classList.toggle("is-active");
});

// STEP 3

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("nav-open");
        hamburgerBtn.classList.remove("is-active");
    });
});

// STEP 4

document.addEventListener("click", function (event) {
    const clickedInsideNavbar = event.target.closest(".navbar");
    if (!clickedInsideNavbar) {
        navMenu.classList.remove("nav-open");
        hamburgerBtn.classList.remove("is-active");
    }
});