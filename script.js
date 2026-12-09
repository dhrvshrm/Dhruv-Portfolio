(function () {
  const root = document.documentElement;
  root.classList.add("js");

  /* Theme toggle */
  document.querySelector(".theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* Mobile menu */
  const ham = document.querySelector(".ham-icon");
  const navLinks = document.querySelector(".nav-links");
  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    ham.classList.toggle("open", open);
    ham.setAttribute("aria-expanded", String(open));
  };
  ham.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* Header border on scroll */
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Highlight the nav link for the section in view */
  const links = [...navLinks.querySelectorAll('a[href^="#"]')];
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  links.forEach((l) => {
    const s = document.querySelector(l.getAttribute("href"));
    if (s) sectionObserver.observe(s);
  });

  /* Fade sections in as they scroll into view */
  document.querySelectorAll(".hero .reveal").forEach((el, i) => el.style.setProperty("--d", i * 0.07 + "s"));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* Rotating word in the headline */
  const rot = document.querySelector(".rotator em");
  const words = ["AI agents", "voice assistants", "RAG copilots", "smart web apps"];
  if (rot && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let w = 0;
    setInterval(() => {
      rot.classList.add("out");
      setTimeout(() => {
        w = (w + 1) % words.length;
        rot.textContent = words[w];
        rot.classList.remove("out");
      }, 350);
    }, 2600);
  }

  /* Copy email */
  const copyBtn = document.querySelector(".copy-email");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyBtn.textContent = "Copied ✓";
      copyBtn.classList.add("copied");
    } catch {
      copyBtn.textContent = copyBtn.dataset.email;
    }
    setTimeout(() => { copyBtn.textContent = "Copy"; copyBtn.classList.remove("copied"); }, 2000);
  });
})();
