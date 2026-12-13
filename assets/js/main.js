
/**
 * Template: Personal
 * Author: BootstrapMade.com
 * URL: https://bootstrapmade.com/personal-free-resume-bootstrap-template/
 * License: https://bootstrapmade.com/license/
 * Adaptació per al portfoli de David Urgell
 */

(function () {
    "use strict";

    // Canvi d'estil de la capçalera
    function toggleScrolled() {
        const header = document.querySelector("#header");

        if (header && header.matches(".scroll-up-sticky, .sticky-top, .fixed-top")) {
            document.body.classList.toggle("scrolled", window.scrollY > 100);
        }
    }

    window.addEventListener("scroll", toggleScrolled);
    window.addEventListener("load", toggleScrolled);

    // Menú de navegació per a mòbils
    const mobileNav = document.querySelector(".mobile-nav-toggle");

    function toggleMenu() {
        document.body.classList.toggle("mobile-nav-active");
        mobileNav.classList.toggle("bi-list");
        mobileNav.classList.toggle("bi-x");
    }

    if (mobileNav) {
        mobileNav.addEventListener("click", toggleMenu);

        document.querySelectorAll("#navmenu a").forEach(link => {
            link.addEventListener("click", () => {
                if (document.body.classList.contains("mobile-nav-active")) {
                    toggleMenu();
                }
            });
        });
    }

    // Eliminar l'animació de càrrega
    const preloader = document.querySelector("#preloader");

    if (preloader) {
        window.addEventListener("load", () => {
            preloader.remove();
        });
    }

    // Botó per tornar a la part superior
    const scrollTop = document.querySelector(".scroll-top");

    if (scrollTop) {

        function toggleScrollTop() {
            scrollTop.classList.toggle("active", window.scrollY > 100);
        }

        scrollTop.addEventListener("click", event => {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        window.addEventListener("scroll", toggleScrollTop);
        window.addEventListener("load", toggleScrollTop);
    }

    // Animacions dels elements
    window.addEventListener("load", () => {
        AOS.init({
            duration: 600,
            easing: "ease-in-out",
            once: true,
            mirror: false
        });
    });

    // Efecte d'escriptura de la pàgina principal
    const typed = document.querySelector(".typed");

    if (typed) {
        new Typed(".typed", {
            strings: typed.getAttribute("data-typed-items").split(","),
            loop: true,
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000
        });
    }

})();
