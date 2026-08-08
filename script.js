/* =========================================
   MAZELTOV CREATIVE
   SCRIPT.JS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ==============================
       PRELOADER
    ============================== */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        if (preloader) {
            preloader.style.opacity = "0";

            setTimeout(() => {
                preloader.style.display = "none";
            }, 600);
        }
    });


    /* ==============================
       MOBILE MENU
    ============================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }

        });


        /* Close menu when link is clicked */

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* ==============================
       STICKY NAVBAR
    ============================== */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 80) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }

    });


    /* ==============================
       ACTIVE NAVIGATION
    ============================== */

    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    function updateActiveNav() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                current = section.getAttribute("id");
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNav);

    updateActiveNav();


    /* ==============================
       SMOOTH SCROLL
    ============================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const href = this.getAttribute("href");

            /* Ignore empty # links */
            if (!href || href === "#") {
                return;
            }

            const target = document.querySelector(href);

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ==============================
       SCROLL TO TOP
    ============================== */

    const topBtn = document.getElementById("topBtn");

    if (topBtn) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 500) {
                topBtn.style.display = "flex";
            } else {
                topBtn.style.display = "none";
            }

        });

        topBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* ==============================
       COUNTER ANIMATION
    ============================== */

    const counters = document.querySelectorAll(".number");

    let counterStarted = false;

    function runCounters() {

        counters.forEach(counter => {

            const originalText = counter.textContent.trim();

            const target = parseInt(originalText.replace(/\D/g, ""));

            const suffix = originalText.replace(/[0-9]/g, "");

            let count = 0;

            const duration = 1800;
            const increment = target / (duration / 16);

            function updateCounter() {

                count += increment;

                if (count < target) {

                    counter.textContent =
                        Math.ceil(count) + suffix;

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent =
                        target + suffix;

                }

            }

            updateCounter();

        });

    }


    const counterSection = document.querySelector(".counter");

    if (counterSection) {

        window.addEventListener("scroll", () => {

            const trigger =
                counterSection.getBoundingClientRect().top
                - window.innerHeight + 150;

            if (trigger < 0 && !counterStarted) {

                counterStarted = true;

                runCounters();

            }

        });

    }


    /* ==============================
       FAQ
    ============================== */

    const questions = document.querySelectorAll(".question");

    questions.forEach(question => {

        question.addEventListener("click", () => {

            question.classList.toggle("open");

        });

    });


    /* ==============================
       CONTACT FORM
    ============================== */

    const form = document.querySelector("#contact form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name =
                form.querySelector('input[type="text"]');

            const email =
                form.querySelector('input[type="email"]');

            const phone =
                form.querySelector('input[type="tel"]') ||
                form.querySelectorAll('input[type="text"]')[1];

            const message =
                form.querySelector("textarea");

            let valid = true;


            /* Remove previous errors */

            form.querySelectorAll("input, textarea").forEach(input => {
                input.classList.remove("error");
            });


            /* Name */

            if (!name || name.value.trim() === "") {

                if (name) {
                    name.classList.add("error");
                }

                valid = false;

            }


            /* Email */

            if (
                !email ||
                email.value.trim() === "" ||
                !email.value.includes("@")
            ) {

                if (email) {
                    email.classList.add("error");
                }

                valid = false;

            }


            /* Phone */

            if (!phone || phone.value.trim() === "") {

                if (phone) {
                    phone.classList.add("error");
                }

                valid = false;

            }


            /* Message */

            if (!message || message.value.trim() === "") {

                if (message) {
                    message.classList.add("error");
                }

                valid = false;

            }


            if (!valid) {

                alert("Please fill in all the required fields correctly.");

                return;

            }


            /* SUCCESS */

            alert(
                "Thank you, " +
                name.value +
                "! Your message has been received."
            );

            form.reset();

        });

    }


    /* ==============================
       FADE-UP ANIMATION
    ============================== */

    const fadeElements =
        document.querySelectorAll(".fade-up");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


        fadeElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        fadeElements.forEach(element => {
            element.classList.add("show");
        });

    }


    /* ==============================
       CURRENT YEAR
    ============================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});