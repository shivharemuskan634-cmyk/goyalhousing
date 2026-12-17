const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const progressBar = document.querySelector(".scroll-progress span");
const activeDayLabel = document.querySelector("#active-day");
const dayCards = [...document.querySelectorAll(".day-card")];
const dayCount = dayCards.length;
let ticking = false;

function updateScrollState() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  const center = window.innerHeight * 0.56;
  let activeIndex = 0;
  let closest = Infinity;
  dayCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const distance = Math.abs(
      rect.top + Math.min(rect.height * 0.32, 220) - center,
    );
    if (distance < closest) {
      closest = distance;
      activeIndex = index;
    }
  });
  dayCards.forEach((card, index) =>
    card.classList.toggle("is-visible", index === activeIndex),
  );
  if (activeDayLabel)
    activeDayLabel.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(dayCount).padStart(2, "0")}`;
  ticking = false;
}
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  },
  { passive: true },
);
window.addEventListener("resize", updateScrollState, { passive: true });
updateScrollState();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        if (entry.target.matches(".counter")) animateCounter(entry.target);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -4% 0px" },
);

document
  .querySelectorAll(
    ".flow-panel,.chart-shell,.roadmap-row:not(.roadmap-header),.counter",
  )
  .forEach((el, index) => {
    if (el.classList.contains("roadmap-row"))
      el.style.transitionDelay = `${(index % 5) * 75}ms`;
    if (el.classList.contains("counter")) el.dataset.started = "false";
    revealObserver.observe(el);
  });

function animateCounter(node) {
  if (node.dataset.started === "true") return;
  node.dataset.started = "true";
  const target = Number(node.dataset.count || 0);
  if (reducedMotion) {
    node.textContent = target;
    return;
  }
  const start = performance.now();
  const duration = 1050;
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    node.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const navToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") !== "true";
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
  navLinks.classList.toggle("open", open);
});
navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }),
);

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav-links a").forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-38% 0px -52% 0px" },
);
sections.forEach((section) => sectionObserver.observe(section));

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const glow = document.querySelector(".cursor-glow");
  window.addEventListener(
    "pointermove",
    (event) => {
      glow.style.setProperty("--mx", `${event.clientX}px`);
      glow.style.setProperty("--my", `${event.clientY}px`);
    },
    { passive: true },
  );
  document.querySelectorAll(".button,.nav-cta").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const r = button.getBoundingClientRect();
      const x = event.clientX - r.left - r.width / 2;
      const y = event.clientY - r.top - r.height / 2;
      button.style.transform = `translate(${x * 0.06}px, ${y * 0.1 - 2}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
  document.querySelectorAll(".platform-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.transform = `translateY(-5px) translateX(${(event.clientX - rect.left - rect.width / 2) * 0.018}px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}
