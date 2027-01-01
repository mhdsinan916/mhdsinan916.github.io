
// =====================================
// MUHAMMAD SINAN - PORTFOLIO JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Welcome message
    console.log("Welcome to Muhammad Sinan's Portfolio!");

    // 2. Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const selector = this.getAttribute("href");
            const target = document.querySelector(selector);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    });


    // 3. Reveal project cards and skill cards
    const animatedCards = document.querySelectorAll(
        ".project-card, .skill-card, .experience-card, .certification-card"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        animatedCards.forEach(card => {
            card.classList.add("reveal");
            observer.observe(card);
        });

    }


    // 4. Highlight active navigation section
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        }, {
            rootMargin: "-30% 0px -60% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // 5. Update footer year automatically
    const footerText = document.querySelector(".footer p");

    if (footerText) {
        footerText.innerHTML =
            `© ${new Date().getFullYear()} Muhammad Sinan.
            Built with HTML, CSS and JavaScript.`;
    }


    // 6. Create scroll-to-top button
    const topButton = document.createElement("button");

    topButton.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    topButton.setAttribute("aria-label", "Scroll to top");

    topButton.className = "scroll-top";

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            topButton.classList.add("visible");
        } else {
            topButton.classList.remove("visible");
        }

    }, { passive: true });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // 7. Resume link validation
    const resumeLink = document.querySelector(
        'a[href="assets/resume.pdf"]'
    );

    if (resumeLink) {

        resumeLink.addEventListener("click", function () {
            console.log("Resume download requested.");
        });

    }

});
