const testimonials = [
    '"This platform transformed our business!"',
    '"Easy to use and very powerful."',
    '"The best choice for our growing company."'
];

let currentIndex = 0;

const testimonialElement = document.getElementById("testimonial-text");

setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    testimonialElement.textContent = testimonials[currentIndex];
}, 3000);

// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
