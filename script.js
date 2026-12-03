// Mobile menu
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
    });
});

// Fade sections in as they scroll into view
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach(item => revealObserver.observe(item));
} else {
    revealItems.forEach(item => item.classList.add("visible"));
}

// Highlight the nav link for the section on screen
const navLinks = nav.querySelectorAll('a[href^="#"]');
const sections = [...navLinks]
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        }
    });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach(section => sectionObserver.observe(section));

// Type out the terminal in the hero
const terminal = document.querySelector("#terminal code");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (terminal && !reduceMotion) {
    const fullHTML = terminal.innerHTML;
    const tokens = fullHTML.match(/<[^>]+>|&[a-z]+;|[\s\S]/g);
    let i = 0;
    let output = "";

    terminal.innerHTML = '<span class="cursor"></span>';

    function typeNext() {
        if (i >= tokens.length) {
            terminal.innerHTML = fullHTML;
            return;
        }

        let token = tokens[i++];
        output += token;

        // Write whole tags at once so markup stays valid
        while (token.startsWith("<") && i < tokens.length) {
            token = tokens[i++];
            output += token;
        }

        terminal.innerHTML = output + '<span class="cursor"></span>';
        setTimeout(typeNext, token === "\n" ? 120 : 14);
    }

    setTimeout(typeNext, 400);
}

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();
