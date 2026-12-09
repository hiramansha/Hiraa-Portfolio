// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.querySelector("#name");
        const formMessage = document.querySelector("#form-message");
        const name = nameInput ? nameInput.value.trim() : "there";

        if (formMessage) {
            formMessage.textContent =
                "Thank you, " + name + "! Your message has been received.";
            formMessage.classList.add("show");
        } else {
            alert(
                "Thank you, " +
                name +
                "! Your message has been received."
            );
        }

        contactForm.reset();
    });
}


// ===============================
// MOBILE NAVIGATION
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-label", "Open menu");
        });
    });
}


// ===============================
// SMOOTH SCROLL REVEAL & SKILL BARS
// ===============================

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill-card, .education-card, .about-box"
);

// Store target widths of skill bars and reset to 0 initially
const skillBars = document.querySelectorAll(".skill-line span");
skillBars.forEach(function (bar) {
    bar.dataset.targetWidth = bar.style.width;
    bar.style.width = "0%";
});

const revealObserver = new IntersectionObserver(
    function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");

                // Animate skill bar inside skill-card when visible
                if (entry.target.classList.contains("skill-card")) {
                    const bar = entry.target.querySelector(".skill-line span");
                    if (bar && bar.dataset.targetWidth) {
                        setTimeout(function () {
                            bar.style.width = bar.dataset.targetWidth;
                        }, 200);
                    }
                }

                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// ===============================
// NAVBAR SHADOW & ACTIVE LINK ON SCROLL
// ===============================

const navbar = document.querySelector("nav");
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateNavbar() {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    // Highlight active section link in navbar
    let currentSection = "";
    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 130;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(function (link) {
        link.style.color = "";
        if (currentSection && link.getAttribute("href") === "#" + currentSection) {
            link.style.color = "var(--pink)";
        }
    });
}

window.addEventListener("scroll", updateNavbar);
window.addEventListener("load", updateNavbar);


// ===============================
// SCROLL TO TOP BUTTON
// ===============================

const topButton = document.querySelector("#scroll-top");

if (topButton) {
    function updateScrollButton() {
        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }
    }

    window.addEventListener("scroll", updateScrollButton);
    window.addEventListener("load", updateScrollButton);

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ===============================
// DARK / LIGHT MODE
// ===============================

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeToggle.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "☀";
            themeToggle.setAttribute("aria-label", "Switch to light mode");
            localStorage.setItem("theme", "dark");
        } else {
            themeToggle.textContent = "☾";
            themeToggle.setAttribute("aria-label", "Switch to dark mode");
            localStorage.setItem("theme", "light");
        }
    });
}
