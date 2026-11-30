
/* ==========================================
   IVA-UK.ONLINE
   Main Website JavaScript
   ========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       1. WEBSITE ELEMENTS
       ========================================== */

    const menuButton = document.getElementById("menuButton");
    const mainNav = document.getElementById("mainNav");
    const header = document.querySelector("header");
    const yearElement = document.getElementById("year");

    const dropdowns = document.querySelectorAll(
        "#mainNav details"
    );

    const mobileScreen = window.matchMedia(
        "(max-width: 900px)"
    );


    /* ==========================================
       2. MOBILE NAVIGATION
       ========================================== */

    function closeMobileMenu() {

        if (!menuButton || !mainNav) return;

        mainNav.classList.remove("open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.innerHTML = "&#9776; Menu";

    }


    function openMobileMenu() {

        if (!menuButton || !mainNav) return;

        mainNav.classList.add("open");

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

        menuButton.innerHTML = "&#10005; Close";

    }


    if (menuButton && mainNav) {

        menuButton.addEventListener("click", function () {

            const isOpen = mainNav.classList.contains("open");

            if (isOpen) {

                closeMobileMenu();

            } else {

                openMobileMenu();

            }

        });

    }


    /* ==========================================
       3. DROPDOWN NAVIGATION
       Only one dropdown open at a time
       ========================================== */

    function closeDropdowns(except = null) {

        dropdowns.forEach(function (dropdown) {

            if (dropdown !== except) {

                dropdown.removeAttribute("open");

            }

        });

    }


    dropdowns.forEach(function (dropdown) {

        dropdown.addEventListener("toggle", function () {

            if (dropdown.open) {

                closeDropdowns(dropdown);

            }

        });

    });


    /* ==========================================
       4. DESKTOP HOVER NAVIGATION
       ========================================== */

    const desktopHover = window.matchMedia(
        "(min-width: 901px) and (hover: hover) and (pointer: fine)"
    );

    dropdowns.forEach(function (dropdown) {

        let closeTimer;

        dropdown.addEventListener("mouseenter", function () {

            if (!desktopHover.matches) return;

            clearTimeout(closeTimer);

            closeDropdowns(dropdown);

            dropdown.open = true;

        });


        dropdown.addEventListener("mouseleave", function () {

            if (!desktopHover.matches) return;

            closeTimer = setTimeout(function () {

                if (!dropdown.contains(document.activeElement)) {

                    dropdown.open = false;

                }

            }, 180);

        });

    });


    /* ==========================================
       5. CLOSE MENUS WHEN CLICKING OUTSIDE
       ========================================== */

    document.addEventListener("click", function (event) {

        if (mainNav && !mainNav.contains(event.target)) {

            closeDropdowns();

        }

        if (header && !header.contains(event.target)) {

            closeMobileMenu();

        }

    });


    /* ==========================================
       6. CLOSE MENUS USING ESCAPE KEY
       ========================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        const openDropdown = document.querySelector(
            "#mainNav details[open]"
        );

        if (openDropdown) {

            const summary = openDropdown.querySelector("summary");

            closeDropdowns();

            if (summary) {

                summary.focus();

            }

        } else if (
            mainNav &&
            mainNav.classList.contains("open")
        ) {

            closeMobileMenu();

            if (menuButton) {

                menuButton.focus();

            }

        }

    });


    /* ==========================================
       7. CLOSE NAVIGATION AFTER SELECTING A LINK
       ========================================== */

    if (mainNav) {

        const navigationLinks = mainNav.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                closeDropdowns();

                if (mobileScreen.matches) {

                    closeMobileMenu();

                }

            });

        });

    }


    /* ==========================================
       8. RESET MENU WHEN SCREEN SIZE CHANGES
       ========================================== */

    mobileScreen.addEventListener("change", function () {

        closeMobileMenu();

        closeDropdowns();

    });


    /* ==========================================
       9. SMOOTH SCROLLING
       ========================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href").slice(1);

            if (!targetId) return;

            const target = document.getElementById(targetId);

            if (!target) return;

            event.preventDefault();

            closeDropdowns();

            closeMobileMenu();

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            target.scrollIntoView({

                behavior: reducedMotion ? "instant" : "smooth",

                block: "start"

            });

            history.pushState(null, "", "#" + targetId);

            if (!target.hasAttribute("tabindex")) {

                target.setAttribute("tabindex", "-1");

            }

            target.focus({ preventScroll: true });

        });

    });


    /* ==========================================
       10. FAQ ACCORDION
       Only one FAQ open at a time
       ========================================== */

    const faqItems = document.querySelectorAll(
        "#faq details"
    );

    faqItems.forEach(function (faq) {

        faq.addEventListener("toggle", function () {

            if (!faq.open) return;

            faqItems.forEach(function (otherFaq) {

                if (otherFaq !== faq) {

                    otherFaq.removeAttribute("open");

                }

            });

        });

    });


    /* ==========================================
       11. AUTOMATIC COPYRIGHT YEAR
       ========================================== */

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* ==========================================
       12. BACK TO TOP BUTTON
       ========================================== */

    const backToTop = document.createElement("button");

    backToTop.type = "button";

    backToTop.textContent = "\u2191";

    backToTop.setAttribute(
        "aria-label",
        "Back to top"
    );

    backToTop.title = "Back to top";

    Object.assign(backToTop.style, {

        position: "fixed",

        bottom: "24px",

        right: "24px",

        width: "48px",

        height: "48px",

        backgroundColor: "#087f80",

        color: "#ffffff",

        border: "none",

        borderRadius: "50%",

        fontSize: "24px",

        fontWeight: "bold",

        cursor: "pointer",

        boxShadow: "0 4px 15px rgba(0,0,0,0.15)",

        zIndex: "100",

        display: "none"

    });

    document.body.appendChild(backToTop);


    function updateBackToTop() {

        backToTop.style.display =

            window.scrollY > 500 ? "block" : "none";

    }


    window.addEventListener(

        "scroll",

        updateBackToTop,

        { passive: true }

    );

    updateBackToTop();


    backToTop.addEventListener("click", function () {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reducedMotion ? "instant" : "smooth"

        });

    });


    /* ==========================================
       13. HEADER SHADOW ON SCROLL
       ========================================== */

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 20) {

            header.style.boxShadow =
                "0 4px 15px rgba(0,0,0,0.06)";

        } else {

            header.style.boxShadow = "none";

        }

    }


    window.addEventListener(

        "scroll",

        updateHeader,

        { passive: true }

    );

    updateHeader();


    /* ==========================================
       14. EXTERNAL LINK SECURITY
       ========================================== */

    document.querySelectorAll(
        'a[target="_blank"]'
    ).forEach(function (link) {

        link.relList.add("noopener", "noreferrer");

    });


    /* ==========================================
       15. WEBSITE INITIALISATION
       ========================================== */

    console.info("IVA-UK.online successfully initialised.");

});


/* ==========================================
   END OF JAVASCRIPT
   ========================================== */
