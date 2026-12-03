document.addEventListener("DOMContentLoaded", () => {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Theme toggle (remembers choice) ---------- */
  const themeBtn = $("#theme-toggle");
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("theme", theme);
  };
  applyTheme(saved || (prefersDark ? "dark" : "light"));
  themeBtn.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- Mobile menu ---------- */
  const nav = $("#nav");
  const menuBtn = $("#menu-toggle");
  const closeMenu = () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  };
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "✕" : "☰";
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeMenu());

  /* ---------- Header shadow, back-to-top, scroll progress ---------- */
  const header = $("#site-header");
  const toTop = $("#back-to-top");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
    toTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Active nav link on scroll ---------- */
  const sections = $$("main section[id]");
  const links = $$("nav a");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) =>
            l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    revealObserver.observe(el);
  });

  /* ---------- Animated counters ---------- */
  const animateCount = (el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));

  /* ---------- Testimonial carousel ---------- */
  const testimonials = [
    { text: "“This platform transformed our business!”", author: "— Alex R., Founder" },
    { text: "“Setup took minutes and our team was productive the same day.”", author: "— Priya S., Product Lead" },
    { text: "“Fast, reliable, and the support is outstanding.”", author: "— Marcus T., CTO" },
    { text: "“We scaled 10x without changing a single thing.”", author: "— Elena G., COO" },
  ];
  const tBox = $(".testimonial");
  const tText = $("#testimonial-text");
  const tAuthor = $("#testimonial-author");
  const dotsWrap = $("#testimonial-dots");
  let current = 0;
  let timer;

  const dots = testimonials.map((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    b.addEventListener("click", () => { show(i); restart(); });
    dotsWrap.appendChild(b);
    return b;
  });

  function show(index) {
    current = index;
    tBox.classList.add("fade");
    setTimeout(() => {
      tText.textContent = testimonials[index].text;
      tAuthor.textContent = testimonials[index].author;
      tBox.classList.remove("fade");
    }, 350);
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show((current + 1) % testimonials.length), 5500);
  }
  show(0);
  restart();
  tBox.addEventListener("mouseenter", () => clearInterval(timer));
  tBox.addEventListener("mouseleave", restart);

  /* ---------- FAQ accordion ---------- */
  $$(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      $$(".faq-q").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.style.maxHeight = null;
      });
      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        const panel = btn.nextElementSibling;
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ---------- Signup form validation ---------- */
  const form = $("#signup-form");
  const email = $("#email");
  const message = $("#form-message");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = email.value.trim();

    if (!emailRe.test(value)) {
      email.classList.add("invalid");
      message.textContent = "Please enter a valid email address.";
      message.style.color = "#fecaca";
      email.focus();
      return;
    }

    email.classList.remove("invalid");
    message.textContent = "🎉 Thanks! Check your inbox to get started.";
    message.style.color = "#bbf7d0";
    form.reset();
    // TODO: send `value` to your backend or email service here.
  });
  email.addEventListener("input", () => email.classList.remove("invalid"));
});
