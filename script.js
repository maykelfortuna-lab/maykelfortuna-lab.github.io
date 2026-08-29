/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = document.getElementById("menuButton");

const navLinks = document.getElementById("navLinks");


/* Open and close menu */

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


/* =========================================
   CLOSE MENU AFTER CLICKING A LINK
========================================= */

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


/* =========================================
   CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " +
        name +
        "! Your message has been submitted."
    );

    contactForm.reset();

});
