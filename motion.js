(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  document.documentElement.classList.add("motion-ready");

  const revealTargets = [
    ".hero-content", ".hero-meta", ".scroll-mark", ".section-kicker",
    ".intro-grid > *", ".intro-photo", ".feature-card", ".menu-title-row",
    ".menu-tools", ".dish", ".quote-inner", ".reservation-copy > *",
    ".reservation-form", ".footer-top > *", ".footer-bottom > *"
  ].join(",");
  document.querySelectorAll(revealTargets).forEach(el => el.classList.add("motion-reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    document.querySelectorAll(".motion-reveal").forEach(el => observer.observe(el));
  } else {
    document.querySelectorAll(".motion-reveal").forEach(el => el.classList.add("is-visible"));
  }

  const hero = document.querySelector(".hero");
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image");
  const heroMeta = document.querySelector(".hero-meta");
  const heroTitle = document.querySelector(".hero h1");
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set([heroTitle, ".hero-copy", ".hero-actions"], { opacity: 0, y: 34, rotateX: 8, transformPerspective: 900 });
    const intro = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.12 });
    intro.fromTo(heroImage, { scale: 1.19, rotateZ: -1.2 }, { scale: 1.04, rotateZ: 0, duration: 2.2 })
      .fromTo(".hero-content .eyebrow", { opacity: 0, x: -28 }, { opacity: 1, x: 0, duration: .8 }, "-=1.45")
      .to(heroTitle, { opacity: 1, y: 0, rotateX: 0, duration: 1.15 }, "-=.48")
      .to(".hero-copy", { opacity: 1, y: 0, duration: .8 }, "-=.72")
      .to(".hero-actions", { opacity: 1, y: 0, duration: .75 }, "-=.55")
      .fromTo(heroMeta, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .7 }, "-=.35");
    gsap.to(heroImage, { yPercent: 13, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: .8 } });
    document.querySelectorAll(".section-pad").forEach(section => {
      const heading = section.querySelector("h2");
      if (heading) gsap.fromTo(heading, { y: 42, rotateX: 5, opacity: 0 }, { y: 0, rotateX: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 86%" } });
    });
    document.querySelectorAll(".feature-card").forEach((card, i) => {
      gsap.fromTo(card, { y: 70, opacity: 0, rotateY: i === 0 ? -5 : 5 }, { y: 0, opacity: 1, rotateY: 0, duration: 1.05, delay: i * .12, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%" } });
    });
  } else {
    heroImage?.classList.add("hero-image-enter");
    heroContent?.classList.add("hero-content-enter");
  }

  // Subtle pointer depth on larger screens; disabled on touch devices.
  if (window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".feature-card, .dish").forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.setProperty("--tilt-x", (y * -3.5).toFixed(2) + "deg");
        card.style.setProperty("--tilt-y", (x * 4.5).toFixed(2) + "deg");
        card.classList.add("has-tilt");
      });
      card.addEventListener("pointerleave", () => {
        card.classList.remove("has-tilt");
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
    document.querySelectorAll(".btn, .bag-button, .add-btn").forEach(button => {
      button.addEventListener("pointermove", e => {
        const r = button.getBoundingClientRect();
        button.style.setProperty("--mx", (e.clientX - r.left) + "px");
        button.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  // Smooth in-page navigation with a reduced-motion-safe native fallback.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();