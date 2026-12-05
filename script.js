
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuButton.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = new FormData(form);

  const subject = encodeURIComponent("Demande de projet — VAREX STUDIO");
  const body = encodeURIComponent(
    "Nom : " + data.get("name") + "\n" +
    "Email : " + data.get("email") + "\n" +
    "Projet : " + data.get("service") + "\n\n" +
    "Description :\n" + data.get("message")
  );

  // Remplacer par l'adresse e-mail professionnelle de l'agence.
  const email = "TON-EMAIL-ICI";
  if (email === "TON-EMAIL-ICI") {
    document.getElementById("formStatus").textContent =
      "Le formulaire est prêt ! Configure d'abord l'adresse e-mail dans script.js.";
    return;
  }

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

// Apparitions progressives au défilement
const revealElements = document.querySelectorAll(
  ".section-heading, .service-card, .work-card, .price-card, .contact-copy, .contact-form"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});
