const phrases = [
  "Spring Boot clinical workflow services",
  "GCP GKE microservices with Pub/Sub events",
  "Cloud Spanner transaction boundaries",
  "Kafka exactly-once delivery strategy",
  "JUnit5 and Spring Test quality gates",
  "agentic AI SDLC guardrails"
];

const typedText = document.querySelector("#typed-text");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const phrase = phrases[phraseIndex];
  typedText.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) {
    charIndex += 1;
    setTimeout(typeLoop, 42);
    return;
  }
  if (!deleting && charIndex === phrase.length) {
    deleting = true;
    setTimeout(typeLoop, 1200);
    return;
  }
  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeLoop, 24);
    return;
  }
  deleting = false;
  phraseIndex = (phraseIndex + 1) % phrases.length;
  setTimeout(typeLoop, 260);
}

if (typedText) {
  typeLoop();
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.count);
    const isDecimal = String(element.dataset.count).includes(".");
    const suffix = target === 99.95 ? "%" : target === 90 ? "%" : "";
    const duration = 1250;
    const started = performance.now();

    function tick(now) {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      element.textContent = isDecimal ? value.toFixed(2) + suffix : Math.round(value) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    countObserver.unobserve(element);
  });
}, { threshold: 0.6 });

document.querySelectorAll("[data-count]").forEach((element) => countObserver.observe(element));

document.querySelectorAll(".filter-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-tabs button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".project-card").forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const visible = filter === "all" || tags.includes(filter);
      card.style.display = visible ? "flex" : "none";
    });
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
